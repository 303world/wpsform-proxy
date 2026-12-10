import http from 'node:http';

const TARGETS = process.env.TARGET
  ? [process.env.TARGET]
  : [
      'https://wpsform-app.714945046.workers.dev',
      'https://wps.303world.ccwu.cc',
    ];
const PORT = process.env.PORT || 10000;

const server = http.createServer(async (req, res) => {
  if (req.url === '/__ping') {
    res.writeHead(200, { 'content-type': 'text/plain', 'cache-control': 'no-store' });
    res.end('ok');
    return;
  }

  const chunks = [];
  for await (const c of req) chunks.push(c);
  const body = chunks.length ? Buffer.concat(chunks) : undefined;

  const headers = {};
  for (const [k, v] of Object.entries(req.headers)) {
    if (k === 'host' || k === 'content-length') continue;
    headers[k] = v;
  }

  let upstream = null;
  let lastErr = null;
  for (const base of TARGETS) {
    try {
      upstream = await fetch(base + req.url, {
        method: req.method,
        headers,
        body,
        redirect: 'manual',
        signal: AbortSignal.timeout(req.url.startsWith('/api/') ? 25000 : 10000),
      });
      if (upstream.status < 500) break;
    } catch (e) {
      lastErr = e;
      upstream = null;
    }
  }

  if (!upstream) {
    res.writeHead(502, { 'content-type': 'text/plain; charset=utf-8' });
    res.end('upstream unavailable: ' + String(lastErr || ''));
    return;
  }

  const out = {};
  for (const [k, v] of upstream.headers) {
    if (k === 'set-cookie' || k === 'content-encoding' || k === 'content-length') continue;
    out[k] = v;
  }
  const cookies = typeof upstream.headers.getSetCookie === 'function' ? upstream.headers.getSetCookie() : [];
  if (cookies.length) out['set-cookie'] = cookies;

  res.writeHead(upstream.status, out);
  res.end(Buffer.from(await upstream.arrayBuffer()));
});

server.listen(PORT, '0.0.0.0', () => console.log('wpsform proxy listening on ' + PORT));
