import http from 'node:http'

const { CAP_URL, SITE_KEY, CAP_SECRET, CONTACT_EMAIL } = process.env

const missing = Object.entries({ CAP_URL, SITE_KEY, CAP_SECRET, CONTACT_EMAIL })
  .filter(([, value]) => !value)
  .map(([name]) => name)
if (missing.length) {
  console.error(`Missing environment variables: ${missing.join(', ')}`)
  process.exit(1)
}

const send = (res, code, body) => {
  res.writeHead(code, { 'Content-Type': 'application/json', 'Cache-Control': 'no-store' })
  res.end(body ? JSON.stringify(body) : undefined)
}

http.createServer(async (req, res) => {
  if (req.method !== 'POST' || req.url !== '/api/contact') return send(res, 404)

  let raw = ''
  for await (const chunk of req) {
    raw += chunk
    if (raw.length > 4096) return send(res, 413)
  }

  let token
  try { token = JSON.parse(raw).token } catch {}
  if (typeof token !== 'string') return send(res, 400)

  try {
    const r = await fetch(`${CAP_URL}/${SITE_KEY}/siteverify`, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ secret: CAP_SECRET, response: token }),
      signal: AbortSignal.timeout(5000),
    })
    // Cap answers rejected tokens with a 4xx status and { success: false, error }
    if (r.status >= 500) throw new Error(`Cap siteverify answered HTTP ${r.status}`)
    const { success, error } = await r.json()
    if (!success) {
      console.warn(`Cap token rejected (HTTP ${r.status}): ${error}`)
      return send(res, 403)
    }
    send(res, 200, { email: CONTACT_EMAIL })
  } catch (err) {
    console.error(`Cap verification failed: ${err.message}`)
    send(res, 502)
  }
}).listen(8080, () => console.log('contact-api listening on :8080'))
