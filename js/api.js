(() => {
  const base = () => (window.APP_CONFIG && APP_CONFIG.GAS_API_URL || '').trim();
  async function parse(res) {
    let json;
    try { json = await res.json(); } catch { throw new Error('Respons server tidak valid. Periksa URL & akses Web App ("Anyone").'); }
    if (!json.ok) throw new Error(json.message || 'Permintaan gagal.');
    return json.data;
  }
  async function request(url, options) {
    if (!base()) throw new Error('GAS_API_URL belum diisi di js/config.js.');
    const ctl = new AbortController();
    const timer = setTimeout(() => ctl.abort(), 30000);
    try { return await parse(await fetch(url, { ...options, signal: ctl.signal, redirect: 'follow' })); }
    catch (e) { throw e.name === 'AbortError' || e instanceof TypeError ? new Error('Tidak dapat menghubungi server. Coba lagi.') : e; }
    finally { clearTimeout(timer); }
  }
  window.Api = {
    ready: () => !!base(),
    get: (action, params = {}) => request(base() + '?' + new URLSearchParams({ action, ...params })),
    // text/plain = "simple request", tanpa preflight CORS
    post: (action, body = {}) => request(base(), { method: 'POST', headers: { 'Content-Type': 'text/plain;charset=utf-8' }, body: JSON.stringify({ action, ...body }) })
  };
})();
