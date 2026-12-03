import { load, get, onChange, update } from './store.js';
import { setRefresh, setScreen, setDrawer, openDrawer, closeDrawer, installEvents, renderSheet, openSheet, closeSheet, icon, bar, toast } from './ui.js';
import { weekStats, fbPending, peoplePending, dayAlerts, yesterdaySummary, levelInfo } from './logic.js';
import { today, weekStart, longDate, esc } from './util.js';
import { PRIO } from './ai.js';
import { LEVELS } from './evo-data.js';

import * as inicio from './screens/inicio.js';
import * as todo from './screens/todo.js';
import * as agenda from './screens/agenda.js';
import * as tarefas from './screens/tarefas.js';
import * as pessoas from './screens/pessoas.js';
import * as feedbacks from './screens/feedbacks.js';
import * as manut from './screens/manutencao.js';
import * as inds from './screens/indicadores.js';
import * as docs from './screens/documentos.js';
import * as semanas from './screens/semanas.js';
import * as ia from './screens/assistente.js';
import * as evo from './screens/evolucao.js';

const ROUTES = {
  inicio: inicio.render,
  todo: todo.render,
  agenda: agenda.render,
  tarefas: tarefas.render,
  passaporte: (p) => pessoas.render('pass', p),
  ape: (p) => pessoas.render('ape', p),
  feedbacks: feedbacks.render,
  manutencao: manut.render,
  indicadores: inds.render,
  documentos: docs.render,
  semanas: semanas.render,
  assistente: ia.render,
  pontos: (p) => evo.render('pontos', p),
  niveis: (p) => evo.render('niveis', p),
  missoes: (p) => evo.render('missoes', p),
  arvore: (p) => evo.render('arvore', p),
  emblemas: (p) => evo.render('emblemas', p)
};
const EVO = ['pontos', 'niveis', 'missoes', 'arvore', 'emblemas'];

function route() {
  const h = location.hash.replace(/^#\/?/, '');
  const [name, ...rest] = h.split('/');
  return { name: ROUTES[name] ? name : 'inicio', params: rest.map(decodeURIComponent) };
}

let lastRoute = '';
function render() {
  const r = route();
  const key = r.name + '/' + r.params.join('/');
  const out = ROUTES[r.name](r.params);
  document.body.classList.toggle('evo-bg', EVO.includes(r.name));
  setScreen(out.html, { ...out.on, openMenu: () => { renderDrawer(); openDrawer(); } });
  if (key !== lastRoute) { window.scrollTo(0, 0); lastRoute = key; if (out.after) out.after(); }
  renderSheet();
}

function renderDrawer() {
  const s = get();
  const r = route().name;
  const ws = weekStats(weekStart(today()));
  const cnt = (n) => (n ? `<span class="cnt">${n}</span>` : `<span class="ok-mark">${icon('check', 16)}</span>`);
  const it = (name, ic, label, right = '') => `<a class="dr-item ${r === name ? 'on' : ''}" href="#/${name}" data-a="close">${icon(ic, 20)}<span class="grow">${label}</span>${right}</a>`;
  const lv = levelInfo(LEVELS);
  setDrawer(`
    <div class="dr-head">
      <div class="row"><div class="dr-av">${esc(s.user.initials || 'MR')}</div><div><div style="font-weight:700;font-size:16px">Minha Rotina</div><div style="font-size:12px;opacity:.85">Painel de supervisão</div></div></div>
      <a class="dr-succ" href="#/semanas" data-a="close"><div class="between"><span>Sucesso da semana</span><b>${ws.pct}%</b></div>${bar(ws.pct, '#fff', 5)}</a>
    </div>
    <div class="dr-nav">
      ${it('inicio', 'home', 'Início')}
      ${it('agenda', 'cal', 'Agenda')}
      ${it('assistente', 'spark', 'Assistente IA')}
      ${it('passaporte', 'card', 'Passaporte', cnt(peoplePending(['pass'])))}
      ${it('ape', 'clip', 'APE', cnt(peoplePending(['ape35', 'ape85'])))}
      ${it('feedbacks', 'chat', 'Feedbacks', cnt(fbPending()))}
      ${it('indicadores', 'chart', 'Indicadores')}
      ${it('manutencao', 'wrench', 'Manutenção')}
      ${it('documentos', 'doc', 'Documentos')}
      <details class="dr-sec" ${EVO.includes(r) ? 'open' : ''}>
        <summary>${icon('chev', 14)} Evolução · nível ${lv.lvl}</summary>
        ${it('pontos', 'list', 'Pontos')}
        ${it('niveis', 'trophy', 'Níveis')}
        ${it('missoes', 'check', 'Missões diárias')}
        ${it('arvore', 'chart', 'Árvore de habilidades')}
        ${it('emblemas', 'trophy', 'Emblemas')}
      </details>
    </div>
    <div class="dr-foot">${it('tarefas', 'gear', 'Configurações')}</div>`, { close: () => closeDrawer() });
}

function avisos() {
  const s = get();
  if (s.settings.lastAviso === today()) return;
  const list = dayAlerts();
  const y = yesterdaySummary();
  update((st) => { st.settings.lastAviso = today(); });
  if (!list.length && !y.tot) return;
  openSheet(() => ({
    html: `<div class="sheet-t">Avisos do dia</div>
      <div class="small mb8">${longDate(today())}${y.tot ? ` · ontem você fez ${y.done} de ${y.tot} diárias` : ''}</div>
      ${list.length ? list.map((a) => `<div class="item"><span class="dot" style="background:${PRIO[a.level].color}"></span><div class="main"><div class="ttl">${esc(a.title)}</div><div class="meta">${esc(a.sub)}</div></div></div>`).join('') : '<div class="empty">Nada importante vencendo. Bom dia!</div>'}
      <div class="actions"><button class="btn primary" data-a="ok">Entendi</button></div>`,
    on: { ok: () => closeSheet() }
  }));
}

function boot() {
  load();
  installEvents();
  setRefresh(render);
  onChange(() => render());
  window.addEventListener('hashchange', () => { closeDrawer(); closeSheet(); render(); });
  render();
  avisos();
  // ao voltar para o app num novo dia, mostra os avisos de novo
  document.addEventListener('visibilitychange', () => { if (!document.hidden) { render(); avisos(); } });
  if ('serviceWorker' in navigator && location.protocol !== 'file:') {
    navigator.serviceWorker.register('sw.js').then((reg) => {
      reg.addEventListener('updatefound', () => {
        const nw = reg.installing;
        nw && nw.addEventListener('statechange', () => { if (nw.state === 'installed' && navigator.serviceWorker.controller) toast('Nova versão instalada. Feche e abra o app para usar.'); });
      });
    }).catch(() => {});
  }
}

boot();
