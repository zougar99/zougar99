#!/usr/bin/env python3
"""Refresh the dynamic blocks of the profile README.

Everything between the `<!-- ABOUT:START -->` / `<!-- PROJECTS:START -->` /
`<!-- AMO:START -->` / `<!-- BLOG:START -->` markers is
regenerated from live data:

* GitHub REST API  -> public repos, stars, forks, followers, top language
* GitHub GraphQL   -> total contributions for the last year
* Blogger RSS      -> the five newest blog posts

The script is intentionally dependency-free (stdlib only) so it can run from a plain
GitHub Actions runner, and it never fails the build: if a source is unreachable the
existing block is left untouched.
"""

from __future__ import annotations

import html
import json
import os
import re
import sys
import urllib.error
import urllib.parse
import urllib.request
import xml.etree.ElementTree as ET
from collections import Counter
from datetime import datetime, timezone
from email.utils import parsedate_to_datetime

USER = os.environ.get("GH_USER", "zougar99")
BLOG_FEED = os.environ.get("BLOG_FEED", "https://werlist99.blogspot.com/feeds/posts/default?alt=rss")
README = os.environ.get("README_PATH", "README.md")
TOKEN = os.environ.get("GITHUB_TOKEN") or os.environ.get("GH_TOKEN")

API = "https://api.github.com"
AMO_API = "https://addons.mozilla.org/api/v5/addons/search/"
AMO_AUTHOR_ID = os.environ.get("AMO_AUTHOR_ID", "19705561")
AMO_USERNAME = os.environ.get("AMO_USERNAME", "werlist99")
PROFILE_HTML = f"https://github.com/{USER}?tab=achievements"
UA = "werlist99-readme-bot/1.0"

LANG_LOGOS = {
    "Python": "python",
    "JavaScript": "javascript",
    "TypeScript": "typescript",
    "HTML": "html5",
    "CSS": "css3",
    "Shell": "gnubash",
    "PHP": "php",
    "Rust": "rust",
    "C#": "dotnet",
    "C++": "cplusplus",
    "Java": "openjdk",
    "Go": "go",
    "Vue": "vuedotjs",
}

LANG_COLORS = {
    "Python": "3776AB",
    "JavaScript": "F7DF1E",
    "TypeScript": "3178C6",
    "HTML": "E34F26",
    "CSS": "1572B6",
    "Shell": "89E051",
    "PHP": "777BB4",
    "Rust": "DEA584",
    "C#": "178600",
    "C++": "F34B7D",
    "Java": "B07219",
    "Go": "00ADD8",
    "Batchfile": "C1F12E",
    "PowerShell": "012456",
    "Lua": "000080",
    "Vue": "41B883",
}


def log(message: str) -> None:
    print(f"[readme] {message}", flush=True)


def request(url: str, *, headers: dict[str, str] | None = None) -> bytes:
    req = urllib.request.Request(url, headers={"User-Agent": UA, **(headers or {})})
    with urllib.request.urlopen(req, timeout=30) as response:
        return response.read()


def api(path: str, *, payload: dict | None = None) -> dict:
    headers = {"Accept": "application/vnd.github+json"}
    if TOKEN:
        headers["Authorization"] = f"Bearer {TOKEN}"
    if payload is None:
        return json.loads(request(f"{API}{path}", headers=headers))
    req = urllib.request.Request(
        f"{API}{path}",
        data=json.dumps(payload).encode(),
        headers={**headers, "Content-Type": "application/json"},
        method="POST",
    )
    with urllib.request.urlopen(req, timeout=30) as response:
        return json.loads(response.read())


def fetch_repos() -> list[dict]:
    repos: list[dict] = []
    page = 1
    while page <= 5:
        chunk = api(f"/users/{USER}/repos?per_page=100&page={page}&sort=updated")
        if not chunk:
            break
        repos.extend(repo for repo in chunk if not repo.get("fork"))
        if len(chunk) < 100:
            break
        page += 1
    return repos


def fetch_contributions() -> int | None:
    if not TOKEN:
        return None
    query = """
    query($login: String!) {
      user(login: $login) {
        contributionsCollection {
          contributionCalendar { totalContributions }
        }
      }
    }
    """
    try:
        data = api("/graphql", payload={"query": query, "variables": {"login": USER}})
        return int(
            data["data"]["user"]["contributionsCollection"]["contributionCalendar"]["totalContributions"]
        )
    except Exception as error:  # noqa: BLE001 - data is optional
        log(f"contributions unavailable: {error}")
        return None


def clean_markdown(text: str) -> str:
    return text.replace("[", "(").replace("]", ")").replace("|", "\\|").strip()


def fetch_blog_posts(limit: int = 5) -> list[tuple[str, str, str]]:
    raw = request(BLOG_FEED)
    root = ET.fromstring(raw)
    posts: list[tuple[str, str, str]] = []
    for item in root.findall(".//item"):
        title = (item.findtext("title") or "").strip()
        link = (item.findtext("link") or "").strip()
        published = (item.findtext("pubDate") or "").strip()
        if not title or not link:
            continue
        try:
            date = parsedate_to_datetime(published).strftime("%d %b %Y")
        except (TypeError, ValueError):
            date = ""
        posts.append((title, link, date))
        if len(posts) >= limit:
            break
    return posts


def blog_block(posts: list[tuple[str, str, str]]) -> str:
    if not posts:
        return (
            "- 📚 **[All posts on werlist99.blogspot.com](https://werlist99.blogspot.com/)** "
            "— refreshed automatically from the blog RSS feed."
        )
    lines = []
    for title, link, date in posts:
        suffix = f" · `{date}`" if date else ""
        lines.append(f"- **[{clean_markdown(title)}]({link})**{suffix}")
    lines.append("")
    lines.append(
        "<sub>🔄 Newest posts from the blog RSS feed — refreshed automatically.</sub>"
    )
    return "\n".join(lines)


def relative_time(iso: str | None) -> str:
    """Human friendly "3 days ago" for a GitHub timestamp."""
    if not iso:
        return "recently"
    try:
        stamp = datetime.fromisoformat(iso.replace("Z", "+00:00"))
    except ValueError:
        return "recently"
    seconds = max(0, (datetime.now(timezone.utc) - stamp).total_seconds())
    minutes = seconds / 60
    if minutes < 60:
        return "just now" if minutes < 2 else f"{int(minutes)} minutes ago"
    hours = minutes / 60
    if hours < 24:
        return "an hour ago" if int(hours) == 1 else f"{int(hours)} hours ago"
    days = hours / 24
    if days < 2:
        return "yesterday"
    if days < 31:
        return f"{int(days)} days ago"
    months = days / 30.4
    if months < 12:
        return "last month" if int(months) == 1 else f"{int(months)} months ago"
    years = months / 12
    return "last year" if int(years) == 1 else f"{int(years)} years ago"


def short_text(text: str | None, limit: int = 92) -> str:
    if not text:
        return "No description yet"
    cleaned = " ".join(text.split())
    if len(cleaned) > limit:
        trimmed = cleaned[:limit].rsplit(" ", 1)[0].rstrip(" ,;:—-")
        cleaned = trimmed + "…"
    return clean_markdown(cleaned)


def about_block(user: dict, repos: list[dict], contributions: int | None, posts: list[tuple[str, str, str]]) -> str:
    """The live half of the About Me section: what I am building right now."""
    # Skip the profile repo itself, archived repos and empty shells — the profile
    # should advertise real projects, not housekeeping repos.
    def is_project(repo: dict) -> bool:
        name = repo.get("name", "").lower()
        description = (repo.get("description") or "").lower()
        if name == USER.lower() or repo.get("archived"):
            return False
        if name.endswith(("-releases", "-builds", "-artifacts")):
            return False
        return "no source code" not in description and "release artifacts" not in description

    candidates = [repo for repo in repos if is_project(repo)]
    described = [repo for repo in candidates if (repo.get("description") or "").strip()]
    recent = sorted(
        described or candidates,
        key=lambda repo: repo.get("pushed_at") or repo.get("updated_at") or "",
        reverse=True,
    )[:3]
    languages = Counter(repo.get("language") for repo in repos if repo.get("language"))
    top_language = languages.most_common(1)[0] if languages else (None, 0)
    stars = sum(repo.get("stargazers_count", 0) for repo in repos)
    forks = sum(repo.get("forks_count", 0) for repo in repos)

    building = []
    for repo in recent:
        building.append(
            f"- **[{clean_markdown(repo['name'])}]({repo['html_url']})** — {short_text(repo.get('description'))}"
        )
        meta = " · ".join(
            part
            for part in [
                repo.get("language") or None,
                f"pushed {relative_time(repo.get('pushed_at'))}",
            ]
            if part
        )
        building.append(f"  <sub>{meta}</sub>")

    numbers = []
    if contributions is not None:
        numbers.append(f"- 🟢 **{contributions:,}** contributions in the last year")
    numbers.append(
        f"- 📦 **{len(repos)}** public projects · ⭐ **{stars}** stars · 🍴 **{forks}** forks"
    )
    if recent:
        numbers.append(
            f"- 🚀 Last shipped: **[{clean_markdown(recent[0]['name'])}]({recent[0]['html_url']})** · "
            f"{relative_time(recent[0].get('pushed_at'))}"
        )
    if top_language[0]:
        numbers.append(f"- 💻 Mostly **{top_language[0]}** ({top_language[1]} repos)")
    if posts:
        title, link, date = posts[0]
        suffix = f" · {date}" if date else ""
        numbers.append(f"- 📝 Latest post: **[{clean_markdown(title)}]({link})**{suffix}")
    else:
        numbers.append("- 📝 Latest posts: **[werlist99.blogspot.com](https://werlist99.blogspot.com/)**")

    return "\n".join(
        [
            "<table>",
            "<tr>",
            '<td width="56%" valign="top">',
            "",
            "**🔭 Currently building**",
            "",
            *building,
            "",
            "</td>",
            '<td width="44%" valign="top">',
            "",
            "**📊 By the numbers**",
            "",
            *numbers,
            "",
            "</td>",
            "</tr>",
            "</table>",
        ]
    )


def number_short(value: int | float | None) -> str:
    if value is None:
        return "—"
    value = int(value)
    if value >= 1_000_000:
        return f"{value / 1_000_000:.1f}M".replace(".0", "")
    if value >= 1_000:
        return f"{value / 1_000:.1f}k".replace(".0", "")
    return str(value)


def localized(value) -> str:
    """AMO returns either a plain string or a {"en-US": "..."} map."""
    if isinstance(value, dict):
        raw = value.get("en-US") or next(iter(value.values()), "") or ""
    else:
        raw = value or ""
    return html.unescape(str(raw))


def fetch_amo_addons() -> list[dict]:
    """Public add-ons published by the account, newest first."""
    attempts = [AMO_USERNAME, AMO_AUTHOR_ID] if AMO_USERNAME else [AMO_AUTHOR_ID]
    for author in attempts:
        query = urllib.parse.urlencode({"author": author, "page_size": 20, "app": "firefox"})
        try:
            payload = json.loads(request(f"{AMO_API}?{query}", headers={"Accept": "application/json"}))
        except Exception as error:  # noqa: BLE001 - AMO is optional
            log(f"AMO lookup for {author!r} failed: {error}")
            continue
        results = payload.get("results") or []
        if results:
            # Safety net: only keep add-ons whose author really is this account,
            # in case the API ever ignores the author filter.
            def is_mine(addon: dict) -> bool:
                for owner in addon.get("authors") or []:
                    url = str(owner.get("url") or "")
                    name = str(owner.get("name") or "").lower()
                    if AMO_AUTHOR_ID in url or (AMO_USERNAME and name == AMO_USERNAME.lower()):
                        return True
                return False

            mine = sorted(
                (addon for addon in results if is_mine(addon)),
                key=lambda addon: addon.get("average_daily_users") or 0,
                reverse=True,
            )
            if mine:
                log(f"AMO: {len(mine)} add-ons for {author!r}")
                return mine
            log(f"AMO: results for {author!r} belong to other authors, skipping")
        else:
            log(f"AMO: no add-ons for {author!r}")
    return []


def amo_block(addons: list[dict]) -> str:
    rows = [
        "| Add-on | Users | Updated |",
        "|:---|--:|--:|",
    ]
    for addon in addons:
        name = localized(addon.get("name")) or addon.get("slug", "add-on")
        summary = short_text(localized(addon.get("summary")), 64)
        slug = addon.get("slug") or ""
        url = (
            "https://addons.mozilla.org/firefox/addon/"
            + urllib.parse.quote(slug, safe="-_.~")
            + "/"
            if slug
            else "https://addons.mozilla.org/"
        )
        rows.append(
            f"| **[{clean_markdown(name)}]({url})**<br><sub>{summary}</sub> "
            f"| {number_short(addon.get('average_daily_users'))} "
            f"| {relative_time(addon.get('last_updated'))} |"
        )
    return "\n".join(rows)


def projects_block(repos: list[dict], limit: int = 8) -> str:
    """Top public projects by stars, kept fresh from the GitHub API."""
    candidates = [
        repo
        for repo in repos
        if repo.get("name", "").lower() != USER.lower()
        and not repo.get("archived")
        and (repo.get("description") or "").strip()
    ]
    ranked = sorted(
        candidates,
        key=lambda repo: (repo.get("stargazers_count", 0), repo.get("pushed_at") or ""),
        reverse=True,
    )[:limit]

    rows = [
        "| Project | What it does | Stack | Stars |",
        "|:---|:---|:---|--:|",
    ]
    for repo in ranked:
        language = repo.get("language") or "—"
        rows.append(
            f"| **[`{clean_markdown(repo['name'])}`]({repo['html_url']})** "
            f"| {short_text(repo.get('description'), 70)} "
            f"| {language} "
            f"| ⭐ {repo.get('stargazers_count', 0)} |"
        )
    return "\n".join(rows)


ACHIEVEMENT_EMOJI = {
    "pull-shark": "🦈",
    "quickdraw": "⚡",
    "yolo": "🎯",
    "pair-extraordinaire": "🤝",
    "galaxy-brain": "🧠",
    "starstruck": "⭐",
    "public-sponsor": "💖",
    "arctic-code-vault-contributor": "❄️",
    "mars-2020-contributor": "🚀",
}

TIER_LABEL = {
    "bronze": ("🥉", "Bronze"),
    "silver": ("🥈", "Silver"),
    "gold": ("🥇", "Gold"),
    "default": ("🥉", "Bronze"),
}


def fetch_achievements() -> list[dict]:
    """GitHub has no achievements API, so read the badges off the profile page.

    Each badge is an <a href="?achievement=slug"> that wraps an image whose file
    name carries the tier, plus an optional "xN" label for repeat unlocks.
    """
    headers = {"User-Agent": "Mozilla/5.0 (compatible; werlist99-readme-bot/1.0)"}
    if TOKEN:
        headers["Authorization"] = f"Bearer {TOKEN}"
    html_text = request(PROFILE_HTML, headers=headers).decode("utf-8", "ignore")

    pattern = re.compile(
        r'href="/[^"]*\?achievement=([a-z0-9-]+)&amp;tab=achievements"[^>]*>(.*?)</a>',
        re.S,
    )
    seen: dict[str, dict] = {}
    for match in pattern.finditer(html_text):
        slug, chunk = match.group(1), match.group(2)
        if slug in seen:
            continue
        name_match = re.search(r'alt="Achievement: ([^"]+)"', chunk)
        tier_match = re.search(r"/assets/[a-z0-9-]+?-(bronze|silver|gold|default)-[0-9a-f]+\.png", chunk)
        count_match = re.search(r">x(\d+)<", chunk)
        seen[slug] = {
            "slug": slug,
            "name": html.unescape(name_match.group(1)) if name_match else slug.replace("-", " ").title(),
            "tier": tier_match.group(1) if tier_match else "default",
            "count": int(count_match.group(1)) if count_match else 1,
        }
    return list(seen.values())


def achievements_block(achievements: list[dict]) -> str:
    rows = [
        "| | Achievement | Tier | Times |",
        "|:--:|:---|:---|:--:|",
    ]
    for item in achievements:
        medal, tier = TIER_LABEL.get(item["tier"], ("🎖️", item["tier"].title()))
        emoji = ACHIEVEMENT_EMOJI.get(item["slug"], "🏅")
        url = f"https://github.com/{USER}?achievement={item['slug']}&tab=achievements"
        rows.append(
            f"| {emoji} | **[{item['name']}]({url})** | {medal} {tier} | ×{item['count']} |"
        )
    rows.append("")
    rows.append(
        f"<sub>🎖️ Read from [github.com/{USER}?tab=achievements]({PROFILE_HTML}) and refreshed automatically.</sub>"
    )
    return "\n".join(rows)


def replace_block(readme: str, name: str, body: str) -> tuple[str, bool]:
    pattern = re.compile(
        rf"(<!-- {name}:START -->)(.*?)(<!-- {name}:END -->)",
        re.DOTALL,
    )
    if not pattern.search(readme):
        log(f"markers for {name} not found — skipping")
        return readme, False
    updated = pattern.sub(lambda match: f"{match.group(1)}\n{body}\n{match.group(3)}", readme)
    return updated, updated != readme


def main() -> int:
    try:
        with open(README, encoding="utf-8") as handle:
            readme = handle.read()
    except OSError as error:
        log(f"cannot read {README}: {error}")
        return 1

    changed = False

    try:
        posts = fetch_blog_posts()
        log(f"{len(posts)} blog posts found")
    except Exception as error:  # noqa: BLE001 - the feed is optional
        log(f"blog feed unavailable, keeping existing posts: {error}")
        posts = []

    try:
        user = api(f"/users/{USER}")
        repos = fetch_repos()
        contributions = fetch_contributions()
        log(f"{len(repos)} repos · {user.get('followers')} followers · {contributions} contributions")
    except (urllib.error.URLError, urllib.error.HTTPError, ValueError, KeyError) as error:
        log(f"GitHub data unavailable, keeping existing blocks: {error}")
        user, repos, contributions = None, [], None

    if user is not None:
        readme, updated = replace_block(readme, "ABOUT", about_block(user, repos, contributions, posts))
        changed = changed or updated
        readme, updated = replace_block(readme, "PROJECTS", projects_block(repos))
        changed = changed or updated

    try:
        achievements = fetch_achievements()
        if achievements:
            log(f"achievements: {', '.join(a['slug'] for a in achievements)}")
            readme, updated = replace_block(readme, "ACHIEVEMENTS", achievements_block(achievements))
            changed = changed or updated
    except Exception as error:  # noqa: BLE001 - scraping is best effort
        log(f"achievements unavailable, keeping existing block: {error}")

    try:
        addons = fetch_amo_addons()
        if addons:
            readme, updated = replace_block(readme, "AMO", amo_block(addons))
            changed = changed or updated
    except Exception as error:  # noqa: BLE001 - AMO is optional
        log(f"AMO data unavailable, keeping existing add-ons: {error}")

    if posts:
        readme, updated = replace_block(readme, "BLOG", blog_block(posts))
        changed = changed or updated

    if changed:
        with open(README, "w", encoding="utf-8") as handle:
            handle.write(readme)
        log("README updated")
    else:
        log("README already up to date")

    return 0


if __name__ == "__main__":
    sys.exit(main())
