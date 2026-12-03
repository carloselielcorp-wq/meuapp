import { get } from '../store.js';
import { refresh, icon, bar, tabs, prioDot, circle, legendPrio, openSheet, closeSheet, pctColor } from '../ui.js';
import { weekStats, todoLevel, toggleTodo, currentRecurring, toggleRec, recLevel, fbPending, maintStatus, dayAlerts } from '../logic.js';
import { PRIO, catOf } from '../ai.js';
import { today, weekStart, longDate, br, esc, fmtNum, DOW_FULL } from '../util.js';
import { openTask } from './tasksheet.js';

const ui = { tab: 'todo', rec: 'daily' };

export function latestInd(name) {
  const ind = get().inds.find((i) => i.name === name);
  if (!ind) return null;
  const months = new Set();
  Object.values(ind.v).forEach((m) => Object.keys(m).forEach((k) => { if (m[k] !== null && m[k] !== '') months.add(k); }));
  const last = [...months].sort().pop();
  if (!last) return { ind, val: null };
  const vals = Object.values(ind.v).map((m) => m[last]).filter((v) => v !== null && v !== '' && v !== undefined).map(Number);
  const val = vals.reduce((a, b) => a + b, 0) / vals.length;
  return { ind, val, month: last, ok: ind.up ? val >= ind.meta : val <= ind.meta };
}

const sortTodos = (a, b) => PRIO[todoLevel(a)].rank - PRIO[todoLevel(b)].rank || (a.date || '9999').localeCompare(b.date || '9999');

function todoMeta(t) {
  const parts = [];
  if (t.date) parts.push(t.date === today() ? 'Hoje' : t.date < today() ? 'Atrasada · ' + br(t.date) : br(t.date));
  if (t.time) parts.push(t.time);
  return parts.join(' · ');
}

function recMeta(o) {
  const r = o.r;
  if (r.kind === 'daily') return r.time || '';
  if (r.kind === 'weekly') return (o.due < today() ? 'Atrasada · ' : '') + DOW_FULL[r.wday] + (r.time ? ' · ' + r.time.toLowerCase() : '');
  return (o.due < today() ? 'Atrasada · ' : '') + 'Dia ' + br(o.due) + (r.time ? ' · ' + r.time.toLowerCase() : '');
}

export function render() {
  const s = get();
  const t = today();
  const ws = weekStats(weekStart(t));
  const alerts = dayAlerts();

  // KPIs
  const cmv = latestInd('CMV'), nps = latestInd('NPS');
  const fbp = fbPending();
  const late = s.maint.filter((m) => maintStatus(m) === 'late').length;
  const kpi = (label, val, meta, color, href) => `<a class="kpi" href="${href}"><div class="l">${label}</div><div class="v" style="color:${color}">${val}</div><div class="m">${meta}</div></a>`;
  const indK = (x, unit) => x && x.val !== null ? [fmtNum(x.val) + unit, 'meta ' + (x.ind.up ? '≥' : '≤') + fmtNum(x.ind.meta) + unit, x.ok ? '#2DB36A' : '#FF8A3D'] : ['—', 'preencher', '#9AA0AA'];
  const [cv, cm, cc] = indK(cmv, '%');
  const [nv, nm, nc] = indK(nps, '');

  // To Do
  const home = s.todos.filter((x) => x.home);
  const pend = home.filter((x) => !x.done).sort(sortTodos);
  const doneToday = s.todos.filter((x) => x.done && x.doneAt === t);
  const totalDay = pend.length + doneToday.length;
  const list = ui.tab === 'todo' ? pend : doneToday;
  const rows = list.map((x) => `<div class="item ${x.done ? 'done' : ''}">${prioDot(todoLevel(x), x.done)}
      <button class="main" data-a="edit" data-id="${x.id}"><div class="ttl">${esc(x.title)}</div>${todoMeta(x) ? `<div class="meta">${todoMeta(x)}</div>` : ''}</button>
      ${circle(x.done, 'toggle', `data-id="${x.id}"`, x.done ? 'Desmarcar' : 'Concluir')}</div>`).join('');

  // Recorrentes
  const recAll = currentRecurring(ui.rec).sort((a, b) => a.due.localeCompare(b.due));
  const recPend = recAll.filter((o) => !o.done);
  const recRows = recPend.map((o) => `<div class="item">${prioDot(recLevel(o.r, o.due))}
      <div class="main"><div class="ttl">${esc(o.r.t)}</div>${recMeta(o) ? `<div class="meta">${esc(recMeta(o))}</div>` : ''}</div>
      ${circle(false, 'rec', `data-k="${o.key}"`, 'Concluir')}</div>`).join('');
  const recCount = (k) => currentRecurring(k).filter((o) => !o.done).length;

  return {
    html: `
      <header class="top"><button class="ibtn" data-a="openMenu" aria-label="Abrir menu">${icon('menu')}</button>
        <div class="grow"><div class="h1">${longDate(t)}</div></div>
        <a class="ibtn" href="#/assistente" aria-label="Assistente IA">${icon('spark')}</a>
        <button class="ibtn" data-a="bell" aria-label="Avisos">${icon('bell')}${alerts.length ? `<span class="badge">${alerts.length}</span>` : ''}</button>
      </header>
      <a class="success" href="#/semanas"><span>Sucesso da semana</span><span class="grow">${bar(ws.pct, pctColor(ws.pct), 4)}</span><b>${ws.pct}%</b></a>
      <div class="kpis">
        ${kpi('CMV', cv, cm, cc, '#/indicadores/CMV')}
        ${kpi('NPS', nv, nm, nc, '#/indicadores/NPS')}
        ${kpi('Feedbacks', fbp ? fbp : icon('check', 18), fbp ? 'pendentes' : 'tudo ok', fbp ? '#F2F3F5' : '#2DB36A', '#/feedbacks')}
        ${kpi('Manut.', late ? late : icon('check', 18), late ? 'atrasadas' : 'em dia', late ? '#FF8A3D' : '#2DB36A', '#/manutencao')}
      </div>

      <section class="card">
        <div class="card-h"><span class="t">To Do de hoje</span><span class="small">${doneToday.length} de ${totalDay} concluídas</span></div>
        ${bar(totalDay ? (doneToday.length / totalDay) * 100 : 0, '#2DB36A', 3)}
        <div class="mt12">${tabs([{ v: 'todo', label: 'A fazer · ' + pend.length, on: ui.tab === 'todo' }, { v: 'done', label: 'Concluídas · ' + doneToday.length, on: ui.tab === 'done' }], 'tab')}</div>
        <div>${rows || `<div class="empty">${ui.tab === 'todo' ? 'Nada pendente aqui.' : 'Nada concluído hoje ainda.'}</div>`}</div>
        <button class="add" data-a="new">${icon('plus', 18)} Nova tarefa</button>
        ${legendPrio()}
        <a class="link" href="#/todo">Lista completa e histórico do mês ${icon('next', 14)}</a>
      </section>

      <section class="card">
        <div class="card-h"><span class="t">Recorrentes</span><a class="small" href="#/tarefas">Configurar</a></div>
        ${tabs([['daily', 'Diárias'], ['weekly', 'Semanais'], ['monthly', 'Mensais']].map(([v, l]) => { const n = recCount(v); return { v, label: l + (n ? ' · ' + n : ' ✓'), on: ui.rec === v, ok: !n }; }), 'recTab')}
        <div>${recRows || `<div class="empty green">${icon('check', 16)} Tudo feito ${ui.rec === 'daily' ? 'hoje' : ui.rec === 'weekly' ? 'nesta semana' : 'neste mês'}</div>`}</div>
      </section>`,
    on: {
      tab: (d) => { ui.tab = d.v; rerender(); },
      recTab: (d) => { ui.rec = d.v; rerender(); },
      toggle: (d) => toggleTodo(d.id),
      edit: (d) => openTask(d.id),
      new: () => openTask(null),
      rec: (d) => { const o = currentRecurring(ui.rec).find((x) => x.key === d.k); if (o) toggleRec(o.r, o.due); },
      bell: () => openSheet(() => {
        const list2 = dayAlerts();
        return {
          html: `<div class="sheet-t">Avisos</div>${list2.length ? list2.map((a) => `<div class="item"><span class="dot" style="background:${PRIO[a.level].color}"></span><div class="main"><div class="ttl">${esc(a.title)}</div><div class="meta">${esc(a.sub)}</div></div></div>`).join('') : '<div class="empty">Nenhum aviso agora.</div>'}
            <div class="actions"><button class="btn" data-a="close">Fechar</button></div>`,
          on: { close: () => closeSheet() }
        };
      })
    }
  };
}

const rerender = refresh;
