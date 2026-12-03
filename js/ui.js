// Pequeno "framework" do app: telas, folhas (bottom sheets), avisos e ícones.
import { esc } from './util.js';
import { PRIO } from './ai.js';

let screenH = {}, sheetH = {}, drawerH = {};
let sheetFn = null;

export const $ = (sel) => document.querySelector(sel);

let refreshFn = null;
export const setRefresh = (f) => { refreshFn = f; };
export const refresh = () => refreshFn && refreshFn();

export function setScreen(html, handlers) {
  $('#main').innerHTML = html;
  screenH = handlers || {};
}
export function setDrawer(html, handlers) { $('#drawer-panel').innerHTML = html; drawerH = handlers || {}; }

export function openSheet(fn) { sheetFn = fn; renderSheet(); $('#sheet-wrap').classList.add('open'); }
export function closeSheet() { sheetFn = null; $('#sheet-wrap').classList.remove('open'); $('#sheet').innerHTML = ''; }
export function renderSheet() {
  if (!sheetFn) return;
  const r = sheetFn();
  if (!r) { closeSheet(); return; }
  $('#sheet').innerHTML = '<div class="grab"></div>' + r.html;
  sheetH = r.on || {};
}
export const sheetOpen = () => !!sheetFn;

export function openDrawer() { $('#drawer').classList.add('open'); }
export function closeDrawer() { $('#drawer').classList.remove('open'); }

let toastTimer;
export function toast(msg) {
  const t = $('#toast');
  t.textContent = msg;
  t.classList.add('show');
  clearTimeout(toastTimer);
  toastTimer = setTimeout(() => t.classList.remove('show'), 3200);
}

function pick(el) {
  if (el.closest('#sheet')) return sheetH;
  if (el.closest('#drawer')) return drawerH;
  return screenH;
}

export function installEvents() {
  document.addEventListener('click', (e) => {
    if (e.target.id === 'sheet-wrap') { closeSheet(); return; }
    if (e.target.id === 'drawer') { closeDrawer(); return; }
    const el = e.target.closest('[data-a]');
    if (!el) return;
    const fn = pick(el)[el.dataset.a];
    if (fn) { e.preventDefault(); fn(el.dataset, el, e); }
  });
  document.addEventListener('input', (e) => {
    const el = e.target.closest('[data-in]');
    if (!el) return;
    const fn = pick(el)[el.dataset.in];
    if (fn) fn(el.value, el.dataset, el);
  });
  document.addEventListener('change', (e) => {
    const el = e.target.closest('[data-ch]');
    if (!el) return;
    const fn = pick(el)[el.dataset.ch];
    if (fn) fn(el.value, el.dataset, el);
  });
  document.addEventListener('keydown', (e) => {
    if (e.key === 'Escape') { if (sheetFn) closeSheet(); else closeDrawer(); return; }
    if (e.key !== 'Enter') return;
    const el = e.target.closest('[data-enter]');
    if (!el) return;
    const fn = pick(el)[el.dataset.enter];
    if (fn) { e.preventDefault(); fn(el.value, el.dataset, el); }
  });
}

// ---------- Peças visuais ----------
export const I = {
  menu: '<path d="M4 7h16M4 12h16M4 17h16"/>',
  back: '<path d="M15 6l-6 6 6 6"/>',
  next: '<path d="M9 6l6 6-6 6"/>',
  bell: '<path d="M6 16v-5a6 6 0 0 1 12 0v5l2 2H4z"/><path d="M10 21h4"/>',
  spark: '<path d="M12 3l1.8 4.7L18.5 9.5l-4.7 1.8L12 16l-1.8-4.7L5.5 9.5l4.7-1.8z"/><path d="M19 15l.8 2.2 2.2.8-2.2.8-.8 2.2-.8-2.2-2.2-.8 2.2-.8z"/>',
  check: '<path d="M5 12l5 5L20 7"/>',
  home: '<path d="M3 11l9-7 9 7v9a1 1 0 0 1-1 1h-5v-6H9v6H4a1 1 0 0 1-1-1z"/>',
  cal: '<rect x="4" y="5" width="16" height="15" rx="2"/><path d="M4 10h16M9 3v4M15 3v4"/>',
  card: '<rect x="3" y="5" width="18" height="14" rx="2"/><circle cx="9" cy="11" r="2"/><path d="M6 16c.6-1.5 1.7-2 3-2s2.4.5 3 2M14 10h4M14 13h3"/>',
  clip: '<rect x="5" y="4" width="14" height="17" rx="2"/><path d="M9 4h6v3H9z"/><path d="M9 13l2 2 4-4"/>',
  chat: '<path d="M4 5h16v11H9l-5 4z"/><path d="M8 9h8M8 12h5"/>',
  chart: '<path d="M5 20V10M12 20V4M19 20v-7"/>',
  wrench: '<path d="M14.7 6.3a4 4 0 0 0-5.4 5.4L3 18l3 3 6.3-6.3a4 4 0 0 0 5.4-5.4l-2.5 2.5-2.5-2.5z"/>',
  doc: '<path d="M6 3h8l4 4v14H6z"/><path d="M14 3v4h4"/>',
  trophy: '<path d="M8 4h8v5a4 4 0 0 1-8 0z"/><path d="M8 6H5a3 3 0 0 0 3 4M16 6h3a3 3 0 0 1-3 4"/><path d="M12 13v4M9 20h6"/>',
  gear: '<circle cx="12" cy="12" r="3"/><path d="M12 2v3M12 19v3M2 12h3M19 12h3M4.9 4.9l2.1 2.1M17 17l2.1 2.1M4.9 19.1L7 17M17 7l2.1-2.1"/>',
  down: '<path d="M12 4v10M7 9l5 5 5-5"/><path d="M4 18h16"/>',
  plus: '<path d="M12 5v14M5 12h14"/>',
  chev: '<path d="M6 9l6 6 6-6"/>',
  send: '<path d="M5 12h14M13 6l6 6-6 6"/>',
  lock: '<rect x="5" y="11" width="14" height="10" rx="2"/><path d="M8 11V8a4 4 0 0 1 8 0v3"/>',
  list: '<path d="M8 6h12M8 12h12M8 18h12M4 6h.01M4 12h.01M4 18h.01"/>'
};
export const icon = (name, size = 22, extra = '') => `<svg width="${size}" height="${size}" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true" ${extra}>${I[name] || ''}</svg>`;

export function header(title, sub, opts = {}) {
  const left = opts.back
    ? `<a class="ibtn" href="${opts.back}" aria-label="Voltar">${icon('back')}</a>`
    : `<button class="ibtn" data-a="openMenu" aria-label="Abrir menu">${icon('menu')}</button>`;
  return `<header class="top">${left}<div class="grow"><div class="h1">${esc(title)}</div>${sub ? `<div class="sub">${esc(sub)}</div>` : ''}</div>${opts.right || ''}</header>`;
}

export const dot = (color, label) => `<span class="dot" style="background:${color}" role="img" aria-label="${esc(label || '')}"></span>`;
export const prioDot = (level, done) => dot(done ? '#4A4F58' : PRIO[level].color, 'Prioridade ' + PRIO[level].name);

export const circle = (done, action, dataset, label) => `<button class="circle ${done ? 'on' : ''}" data-a="${action}" ${dataset} aria-pressed="${done}" aria-label="${esc(label)}">${done ? icon('check', 13, 'stroke-width="3"') : ''}</button>`;

export function tabs(items, action) {
  return `<div class="seg" role="group">${items.map((t) => `<button class="${t.on ? 'on' : ''} ${t.ok ? 'ok' : ''}" data-a="${action}" data-v="${esc(t.v)}" aria-pressed="${!!t.on}">${esc(t.label)}</button>`).join('')}</div>`;
}

export function chips(items, action) {
  return `<div class="chips">${items.map((t) => `<button class="chip ${t.on ? 'on' : ''} ${t.danger ? 'danger' : ''}" data-a="${action}" data-v="${esc(t.v)}" aria-pressed="${!!t.on}">${t.color ? `<span class="dot sm" style="background:${t.color}"></span>` : ''}${esc(t.label)}${t.x ? ' <span aria-hidden="true">×</span>' : ''}</button>`).join('')}</div>`;
}

export const bar = (pct, color = '#2DB36A', h = 6) => `<div class="bar" style="height:${h}px"><i style="width:${Math.max(0, Math.min(100, pct))}%;background:${color}"></i></div>`;
export const pctColor = (p) => (p >= 80 ? '#2DB36A' : p >= 50 ? '#F2C94C' : '#FF3B6B');

export const sw = (on, action, label, extra = '') => `<button class="switch ${on ? 'on' : ''}" role="switch" aria-checked="${on}" aria-label="${esc(label)}" data-a="${action}" ${extra}><i></i></button>`;

export const legendPrio = () => `<div class="legend">${Object.values(PRIO).map((p) => `<span>${dot(p.color)}${p.name}</span>`).join('')}</div>`;
