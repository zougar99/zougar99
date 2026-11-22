import { profile } from '../data/profile'

export function Footer() {
  return (
    <footer className="footer">
      <div className="container footer__inner">
        <div className="footer__quote">
          <em>&ldquo;Fix it, automate it, write about it.&rdquo;</em> — {profile.name}
        </div>
        <div className="footer__meta">
          <span className="footer__views">
            <img
              src="https://komarev.com/ghpvc/?username=zougar99&color=blueviolet&style=flat-square&label=profile+views"
              alt="profile views"
              height={18}
              loading="lazy"
            />
          </span>
          <span>Built with React · data from the GitHub API</span>
          <a href="https://github.com/zougar99" target="_blank" rel="noreferrer noopener">
            Source ↗
          </a>
          <a href="#home">Back to top ↑</a>
        </div>
      </div>
    </footer>
  )
}
