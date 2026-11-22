import { useEffect, useState } from 'react'
import { fetchGithubData, snapshot, type GithubData } from '../lib/github'

type State = {
  data: GithubData
  loading: boolean
  refresh: () => void
}

export function useGithub(): State {
  const [data, setData] = useState<GithubData>(snapshot)
  const [loading, setLoading] = useState(true)
  const [nonce, setNonce] = useState(0)

  useEffect(() => {
    const controller = new AbortController()
    let cancelled = false
    setLoading(true)

    fetchGithubData(controller.signal)
      .then((result) => {
        if (cancelled) return
        setData(result)
      })
      .catch(() => {
        /* fetchGithubData already falls back; nothing left to do */
      })
      .finally(() => {
        if (!cancelled) setLoading(false)
      })

    return () => {
      cancelled = true
      controller.abort()
    }
  }, [nonce])

  return { data, loading, refresh: () => setNonce((value) => value + 1) }
}
