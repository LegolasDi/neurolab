// Live requests, no persistent cache or stored patient records.
self.addEventListener('fetch', event => {
  const request = event.request
  if (request.mode !== 'navigate' || request.method !== 'GET' ||
      request.url.startsWith(self.registration.scope+'beta/') || !request.url.startsWith(self.registration.scope)) return
  event.respondWith(fetch(request).catch(() => new Response(
    '<!doctype html><html lang="ru"><meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1"><title>Нейролаб</title><main style="font:18px/1.6 system-ui;color:#153e38;margin:12vh auto;max-width:30em;padding:20px"><h1>Нейролаб</h1>Не удалось подключиться к лаборатории. Проверьте интернет и повторите попытку.<p><a href="./">Открыть снова</a></p></main></html>',
    {status:503,headers:{'Content-Type':'text/html; charset=utf-8','Cache-Control':'no-store'}}
  )))
})