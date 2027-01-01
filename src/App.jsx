import { useEffect, useState } from 'react'

// Written when the container starts, so one image works with any backend.
const apiUrl = (window.APP_CONFIG?.apiUrl || '').replace(/\/+$/, '')

export default function App() {
  const [info, setInfo] = useState(null)
  const [error, setError] = useState(
    apiUrl ? null : 'API_URL is not set, so there is no backend to call.',
  )

  useEffect(() => {
    if (!apiUrl) return
    fetch(`${apiUrl}/api/info`)
      .then((res) => {
        if (!res.ok) throw new Error(`The backend answered ${res.status}.`)
        return res.json()
      })
      .then(setInfo)
      .catch((e) => setError(e.message))
  }, [])

  return (
    <main>
      <h1>demo-fe</h1>
      <section>
        <h2>Frontend</h2>
        <dl>
          <dt>Version</dt><dd>{__APP_VERSION__}</dd>
          <dt>Commit</dt><dd>{__APP_COMMIT__}</dd>
        </dl>
      </section>
      <section>
        <h2>Backend</h2>
        {error && <p className="error">{error}</p>}
        {!error && !info && <p>Loading…</p>}
        <dl>
          <dt>Address</dt><dd>{apiUrl || 'none'}</dd>
          {info && (
            <>
              <dt>Version</dt><dd>{info.version}</dd>
              <dt>Commit</dt><dd>{info.commit}</dd>
              <dt>Database</dt><dd>{info.database}</dd>
              {info.storage && <><dt>File storage</dt><dd>{info.storage}</dd></>}
              <dt>Notes saved</dt><dd>{info.notes}</dd>
            </>
          )}
        </dl>
      </section>
    </main>
  )
}
