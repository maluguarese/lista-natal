/* Lista de Natal — salva num JSON gratuito (jsonblob.com), sem banco de dados.
   Depois de criar a lista compartilhada, você pode fixar o código aqui embaixo
   para o link funcionar mesmo sem o #código no final. */
const LISTA_ID = '';

const API = 'https://jsonblob.com/api/jsonBlob';
const SEED = [{"id": "a01", "s": "alim", "n": "Amêndoas laminadas", "q": "", "w": "", "d": false, "h": false, "o": 1}, {"id": "a02", "s": "alim", "n": "Castanha-de-caju", "q": "", "w": "", "d": false, "h": false, "o": 2}, {"id": "a03", "s": "alim", "n": "Milho", "q": "", "w": "", "d": false, "h": false, "o": 3}, {"id": "a04", "s": "alim", "n": "Cebola", "q": "", "w": "", "d": false, "h": false, "o": 4}, {"id": "a05", "s": "alim", "n": "Azeitona", "q": "", "w": "", "d": true, "h": false, "o": 5}, {"id": "a06", "s": "alim", "n": "Palmito", "q": "", "w": "", "d": false, "h": false, "o": 6}, {"id": "a07", "s": "alim", "n": "Pepino", "q": "", "w": "", "d": false, "h": false, "o": 7}, {"id": "a08", "s": "alim", "n": "Tomate", "q": "", "w": "", "d": false, "h": false, "o": 8}, {"id": "a09", "s": "alim", "n": "Tomate-cereja", "q": "", "w": "", "d": false, "h": false, "o": 9}, {"id": "a10", "s": "alim", "n": "Presunto", "q": "", "w": "", "d": false, "h": false, "o": 10}, {"id": "a11", "s": "alim", "n": "Queijo", "q": "", "w": "", "d": false, "h": false, "o": 11}, {"id": "a12", "s": "alim", "n": "Cenoura", "q": "", "w": "", "d": false, "h": false, "o": 12}, {"id": "a13", "s": "alim", "n": "Alho", "q": "", "w": "", "d": false, "h": false, "o": 13}, {"id": "a14", "s": "alim", "n": "Mostarda", "q": "", "w": "", "d": false, "h": false, "o": 14}, {"id": "a15", "s": "alim", "n": "Azeite de oliva", "q": "", "w": "", "d": false, "h": false, "o": 15}, {"id": "a16", "s": "alim", "n": "Manjericão", "q": "", "w": "", "d": false, "h": false, "o": 16}, {"id": "a18", "s": "alim", "n": "Farofa", "q": "", "w": "", "d": false, "h": false, "o": 18}, {"id": "a19", "s": "alim", "n": "Mix de folhas", "q": "", "w": "", "d": false, "h": false, "o": 19}, {"id": "a20", "s": "alim", "n": "Maionese", "q": "", "w": "", "d": false, "h": false, "o": 20}, {"id": "s01", "s": "sobr", "n": "Morango", "q": "1 kg", "w": "", "d": false, "h": false, "o": 21}, {"id": "s02", "s": "sobr", "n": "Limões", "q": "5", "w": "", "d": false, "h": false, "o": 22}, {"id": "s03", "s": "sobr", "n": "Mirtilo", "q": "400 g", "w": "", "d": false, "h": false, "o": 23}, {"id": "s04", "s": "sobr", "n": "Leite condensado", "q": "4", "w": "", "d": false, "h": false, "o": 24}, {"id": "s05", "s": "sobr", "n": "Creme de leite", "q": "5 caixas", "w": "", "d": false, "h": false, "o": 25}, {"id": "s06", "s": "sobr", "n": "Chocolate", "q": "200 g", "w": "", "d": false, "h": false, "o": 26}, {"id": "s07", "s": "sobr", "n": "Leite em pó", "q": "", "w": "", "d": false, "h": false, "o": 27}, {"id": "s08", "s": "sobr", "n": "Biscoito", "q": "2 pacotes", "w": "", "d": false, "h": false, "o": 28}, {"id": "b01", "s": "bebi", "n": "Água com gás", "q": "", "w": "", "d": false, "h": false, "o": 29}, {"id": "b02", "s": "bebi", "n": "Coca-Cola Zero", "q": "", "w": "", "d": false, "h": false, "o": 30}, {"id": "b03", "s": "bebi", "n": "Cerveja", "q": "", "w": "", "d": false, "h": false, "o": 31}, {"id": "b04", "s": "bebi", "n": "Aperol", "q": "", "w": "", "d": true, "h": false, "o": 32}, {"id": "b05", "s": "bebi", "n": "Laranjas", "q": "", "w": "", "d": false, "h": false, "o": 33}, {"id": "b06", "s": "bebi", "n": "Schweppes", "q": "", "w": "", "d": false, "h": false, "o": 34}, {"id": "b07", "s": "bebi", "n": "Caipira", "q": "", "w": "", "d": false, "h": false, "o": 35}];
const SECS = ['alim', 'sobr', 'bebi'];
const TITLES = { alim: 'Alimentos e ingredientes', sobr: 'Sobremesas de Natal', bebi: 'Bebidas' };
const POLL_MS = 8000;

const $ = s => document.querySelector(s);
let blobId = LISTA_ID || decodeURIComponent(location.hash.slice(1)).trim();
let items = [];
let filter = 'all', q = '', open = null, lastOp = null, pending = 0, loaded = false;
let queue = Promise.resolve();

const esc = s => String(s ?? '').replace(/[&<>"']/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]));
const norm = s => String(s || '').normalize('NFD').replace(/[̀-ͯ]/g, '').toLowerCase();
const uid = () => Date.now().toString(36) + Math.random().toString(36).slice(2, 7);
const clone = o => JSON.parse(JSON.stringify(o));
const check = '<svg viewBox="0 0 24 24" width="14" height="14" fill="none" stroke="#fff" stroke-width="3.2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M5 12.5l4.5 4.5L19 7"/></svg>';

function status(t, warn) { const e = $('#st'); e.textContent = t || ''; e.className = warn ? 'warn' : ''; }
function clean(list) {
  return (Array.isArray(list) ? list : []).filter(x => x && x.id).map(x => ({
    id: String(x.id), s: SECS.includes(x.s) ? x.s : 'alim', n: String(x.n || ''), q: String(x.q || ''),
    w: String(x.w || ''), d: !!x.d, h: !!x.h, o: +x.o || 0
  }));
}

/* ---------- armazenamento ---------- */
const local = {
  get() { try { return JSON.parse(localStorage.getItem('lista-natal-local')); } catch (e) { return null; } },
  set(v) { try { localStorage.setItem('lista-natal-local', JSON.stringify(v)); } catch (e) { } }
};
async function remoteGet() {
  const r = await fetch(`${API}/${encodeURIComponent(blobId)}`, { headers: { Accept: 'application/json' }, cache: 'no-store' });
  if (r.status === 404) throw new Error('notfound');
  if (!r.ok) throw new Error('http ' + r.status);
  const j = await r.json();
  return clean(j && j.items);
}
async function remotePut(list) {
  const r = await fetch(`${API}/${encodeURIComponent(blobId)}`, {
    method: 'PUT', headers: { 'Content-Type': 'application/json', Accept: 'application/json' },
    body: JSON.stringify({ items: list, t: Date.now() })
  });
  if (!r.ok) throw new Error('http ' + r.status);
}

/* Cada mudança é uma operação aplicada sobre a versão mais nova da lista,
   assim duas pessoas editando ao mesmo tempo não apagam o trabalho uma da outra. */
const ops = {
  set: (id, patch) => list => { const it = list.find(x => x.id === id); if (it) Object.assign(it, patch); },
  del: id => list => { const i = list.findIndex(x => x.id === id); if (i > -1) list.splice(i, 1); },
  put: item => list => { const i = list.findIndex(x => x.id === item.id); if (i > -1) list[i] = clone(item); else list.push(clone(item)); }
};
function apply(op) {
  op(items); render(true);
  if (!blobId) { local.set(items); return; }
  pending++; status('Salvando…');
  queue = queue.then(async () => {
    const fresh = await remoteGet();
    op(fresh);
    await remotePut(fresh);
    if (--pending === 0) { items = fresh; render(false); status('Tudo salvo ✓'); }
  }).catch(() => { pending = Math.max(0, pending - 1); status('Não deu para salvar. Confira a internet e tente de novo.', 1); refresh(); });
}
function remember(id) { const it = items.find(x => x.id === id); lastOp = { id, before: it ? clone(it) : null }; }

async function refresh() {
  if (!blobId || pending) return;
  try {
    const fresh = await remoteGet();
    if (pending) return;
    if (JSON.stringify(fresh) !== JSON.stringify(items) || !loaded) { items = fresh; loaded = true; render(false); }
  } catch (e) {
    if (e.message === 'notfound') status('Essa lista não foi encontrada. Confira se o link está completo.', 1);
    else status('Sem conexão com a lista agora. Tentando de novo…', 1);
    if (!loaded) { loaded = true; render(true); }
  }
}

/* ---------- desenho ---------- */
function itemHTML(it) {
  const row = `<li class="it${it.d ? ' done' : ''}" data-i="${esc(it.id)}"><button class="ck" data-a="tog" aria-pressed="${it.d}" aria-label="${it.d ? 'Desmarcar' : 'Marcar como comprado'}: ${esc(it.n)}"><span>${check}</span></button><button class="nm" data-a="edit" aria-expanded="${open === it.id}"><span class="t">${it.h ? '<i class="dot" title="Destaque"></i>' : ''}${esc(it.n)}</span>${it.q ? `<span class="q">${esc(it.q)}</span>` : ''}${it.w ? `<span class="w">${esc(it.w)}</span>` : ''}</button></li>`;
  if (open !== it.id) return row;
  return row + `<li class="ed" data-i="${esc(it.id)}"><label>Item<input type="text" data-f="n" value="${esc(it.n)}"></label><label>Quantidade<input type="text" data-f="q" value="${esc(it.q)}" placeholder="ex.: 2 kg"></label><label class="full">Quem leva<input type="text" data-f="w" value="${esc(it.w)}" placeholder="Nome de quem vai comprar"></label><label class="chk full"><input type="checkbox" data-f="h"${it.h ? ' checked' : ''}> Destacar este item</label><div class="eb full"><button data-a="save" class="pri">Salvar</button><button data-a="cancel">Cancelar</button><button data-a="del" class="del">Excluir item</button></div></li>`;
}
function render(force) {
  let all = 0, done = 0; const nq = norm(q), act = document.activeElement;
  if (open && !items.some(x => x.id === open)) open = null;
  for (const sid of SECS) {
    const card = document.querySelector(`.card[data-s="${sid}"]`), ul = card.querySelector('ul');
    const list = items.filter(x => x.s === sid).sort((a, b) => a.o - b.o || (a.id < b.id ? -1 : 1));
    const d = list.filter(x => x.d).length, n = list.length; all += n; done += d;
    card.querySelector('.cnt').textContent = loaded ? `${d}/${n}` : '';
    card.querySelector('.pb i').style.width = (n ? d / n * 100 : 0) + '%';
    if (!loaded || (!force && ul.contains(act) && act.closest('.ed'))) continue;
    const vis = list.filter(x => (filter === 'all' || (filter === 'done') === x.d) && (!nq || norm(x.n + ' ' + x.q + ' ' + x.w).includes(nq)));
    ul.innerHTML = vis.length ? vis.map(itemHTML).join('') : `<li class="none">${n && d === n && filter === 'todo' ? 'Tudo comprado nesta parte.' : 'Nada por aqui.'}</li>`;
  }
  if (loaded) { $('#tot').innerHTML = `<b>${done}</b> de ${all} itens comprados`; $('#totbar').style.width = (all ? done / all * 100 : 0) + '%'; }
  for (const b of document.querySelectorAll('.seg button')) b.setAttribute('aria-pressed', b.dataset.f === filter);
  $('#undo').disabled = !lastOp;
}

/* ---------- compartilhar ---------- */
function shareLink() { return location.origin + location.pathname + (LISTA_ID ? '' : '#' + blobId); }
function showShare() {
  const box = $('#share'), txt = $('#shareText'), inp = $('#shareLink'), btn = $('#shareBtn');
  box.hidden = false;
  if (blobId) {
    txt.textContent = 'Lista compartilhada! Mande este link para o pessoal. Quem abrir pode editar.';
    inp.value = shareLink(); btn.textContent = 'Copiar link'; btn.disabled = false;
  } else {
    txt.textContent = 'Esta lista ainda está só neste aparelho. Crie a lista compartilhada para todo mundo editar a mesma.';
    inp.value = ''; btn.textContent = 'Criar lista compartilhada';
  }
}
$('#shareBtn').addEventListener('click', async e => {
  const btn = e.currentTarget;
  if (blobId) {
    try { await navigator.clipboard.writeText(shareLink()); btn.textContent = 'Link copiado!'; }
    catch (err) { $('#shareLink').select(); btn.textContent = 'Copie o link ao lado'; }
    setTimeout(() => { btn.textContent = 'Copiar link'; }, 2000);
    return;
  }
  btn.disabled = true; btn.textContent = 'Criando…';
  try {
    const r = await fetch(API, { method: 'POST', headers: { 'Content-Type': 'application/json', Accept: 'application/json' }, body: JSON.stringify({ items, t: Date.now() }) });
    const loc = r.headers.get('Location') || r.headers.get('X-jsonblob-id') || r.headers.get('X-Jsonblob-Id') || '';
    const id = loc.split('/').filter(Boolean).pop();
    if (!r.ok || !id) throw new Error('sem id');
    blobId = id; history.replaceState(null, '', '#' + id);
    showShare(); status('Lista compartilhada criada ✓');
  } catch (err) {
    btn.disabled = false; btn.textContent = 'Criar lista compartilhada';
    status('Não foi possível criar a lista compartilhada agora. Tente de novo em instantes.', 1);
  }
});
window.addEventListener('hashchange', () => {
  if (LISTA_ID) return;
  const id = decodeURIComponent(location.hash.slice(1)).trim();
  if (id && id !== blobId) { blobId = id; loaded = false; showShare(); refresh(); }
});

/* ---------- interações ---------- */
const list = $('#list');
list.addEventListener('click', e => {
  const b = e.target.closest('[data-a]'); if (!b) return;
  const li = b.closest('[data-i]'), it = li && items.find(x => x.id === li.dataset.i); if (!it) return;
  const a = b.dataset.a;
  if (a === 'tog') { remember(it.id); apply(ops.set(it.id, { d: !it.d })); }
  else if (a === 'edit') { open = open === it.id ? null : it.id; render(true); const i = list.querySelector('.ed input'); if (i) i.focus(); }
  else if (a === 'cancel') { open = null; render(true); }
  else if (a === 'del') { remember(it.id); open = null; apply(ops.del(it.id)); }
  else if (a === 'save') save(li);
});
function save(li) {
  const it = items.find(x => x.id === li.dataset.i); if (!it) return;
  const v = k => li.querySelector(`[data-f="${k}"]`); const n = v('n').value.trim();
  if (!n) { v('n').focus(); return; }
  const patch = { n, q: v('q').value.trim(), w: v('w').value.trim(), h: v('h').checked };
  open = null;
  if (patch.n !== it.n || patch.q !== it.q || patch.w !== it.w || patch.h !== it.h) { remember(it.id); apply(ops.set(it.id, patch)); }
  else render(true);
}
list.addEventListener('keydown', e => {
  const li = e.target.closest('.ed'); if (!li) return;
  if (e.key === 'Enter' && e.target.type !== 'checkbox') { e.preventDefault(); save(li); }
  if (e.key === 'Escape') { open = null; render(true); }
});
list.addEventListener('submit', e => {
  e.preventDefault();
  const fm = e.target, inp = fm.querySelector('input'), n = inp.value.trim(); if (!n) return;
  const item = { id: uid(), s: fm.closest('.card').dataset.s, n, q: '', w: '', d: false, h: false, o: Date.now() };
  inp.value = ''; lastOp = { id: item.id, before: null };
  if (filter === 'done') filter = 'all';
  apply(ops.put(item)); inp.focus();
});
document.querySelector('.seg').addEventListener('click', e => { const b = e.target.closest('button'); if (!b) return; filter = b.dataset.f; render(true); });
$('#busca').addEventListener('input', e => { q = e.target.value; render(true); });
$('#undo').addEventListener('click', () => {
  if (!lastOp) return; const { id, before } = lastOp; lastOp = null;
  apply(before ? ops.put(before) : ops.del(id));
});
$('#copy').addEventListener('click', async e => {
  const b = e.currentTarget;
  const parts = SECS.map(sid => {
    const r = items.filter(x => x.s === sid && !x.d).sort((a, b) => a.o - b.o);
    return r.length ? `*${TITLES[sid]}*\n` + r.map(x => `- ${x.n}${x.q ? ' (' + x.q + ')' : ''}${x.w ? ' – leva: ' + x.w : ''}`).join('\n') : '';
  }).filter(Boolean);
  const txt = parts.length ? 'Lista de Natal – falta comprar\n\n' + parts.join('\n\n') : 'Lista de Natal: tudo comprado!';
  try { await navigator.clipboard.writeText(txt); b.textContent = 'Copiado!'; } catch (err) { b.textContent = 'Não deu para copiar'; }
  setTimeout(() => { b.textContent = 'Copiar o que falta'; }, 1800);
});

/* ---------- início ---------- */
showShare();
setInterval(() => { if (!document.hidden) refresh(); }, POLL_MS);
document.addEventListener('visibilitychange', () => { if (!document.hidden) refresh(); });
if (blobId) refresh();
else { items = clean(local.get() || SEED); loaded = true; render(true); }
