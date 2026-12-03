import { get, update } from '../store.js';
import { header, icon, tabs, prioDot, circle, refresh, toast, legendPrio } from '../ui.js';
import { todoLevel, toggleTodo, todoPts } from '../logic.js';
import { PRIO, catOf, allCats } from '../ai.js';
import { today, br, esc, monthKey, addMonths, monthName } from '../util.js';
import { openTask } from './tasksheet.js';

const ui = { tab: 'pend', month: null };

export function render() {
  const s = get();
  const t = today();
  ui.month = ui.month || monthKey(t);
  const pend = s.todos.filter((x) => !x.done);
  const done = s.todos.filter((x) => x.done && monthKey(x.doneAt || t) === ui.month);
  const list = ui.tab === 'pend' ? pend : done;
  const groups = {};
  for (const x of list) (groups[x.cat] = groups[x.cat] || []).push(x);
  const order = Object.keys(groups).sort((a, b) => {
    const ra = Math.min(...groups[a].map((x) => PRIO[todoLevel(x)].rank)), rb = Math.min(...groups[b].map((x) => PRIO[todoLevel(x)].rank));
    return ra - rb || catOf(a)[0].localeCompare(catOf(b)[0]);
  });
  const cards = order.map((k) => {
    const [name, color, by] = catOf(k);
    const items = groups[k].sort((a, b) => ui.tab === 'pend'
      ? PRIO[todoLevel(a)].rank - PRIO[todoLevel(b)].rank || (a.date || '9').localeCompare(b.date || '9')
      : (b.doneAt || '').localeCompare(a.doneAt || ''));
    return `<section class="card"><div class="card-h"><span class="dot" style="background:${color}"></span><span class="t">${esc(name)}</span>${by === 'ia' ? '<span class="tiny">criada pela IA</span>' : ''}<span class="small">${items.length}</span></div>
      ${items.map((x) => {
        const meta = [x.loja, x.date ? (x.done ? '' : x.date < t ? 'Atrasada · ' : 'Prazo ') + br(x.date) : '', x.time, x.done ? 'feita ' + br(x.doneAt) + ' · +' + todoPts(x) : ''].filter(Boolean).join(' · ');
        return `<div class="item ${x.done ? 'done' : ''}">${prioDot(todoLevel(x), x.done)}
          <button class="main" data-a="edit" data-id="${x.id}"><div class="ttl">${esc(x.title)}</div>${meta ? `<div class="meta">${esc(meta)}</div>` : ''}</button>
          ${x.done ? '' : `<button class="pill" data-a="pin" data-id="${x.id}" aria-pressed="${x.home}" style="${x.home ? 'color:#F2F3F5' : ''}">${x.home ? 'No Início' : '+ Início'}</button>`}
          ${circle(x.done, 'toggle', `data-id="${x.id}"`, x.done ? 'Desmarcar' : 'Concluir')}</div>`;
      }).join('')}</section>`;
  }).join('');

  return {
    html: `${header('To Do completo', pend.length + ' pendentes · ' + Object.keys(allCats()).length + ' categorias', { back: '#/inicio' })}
      ${tabs([{ v: 'pend', label: 'Pendentes · ' + pend.length, on: ui.tab === 'pend' }, { v: 'done', label: 'Concluídas', on: ui.tab === 'done' }], 'tab')}
      ${ui.tab === 'done' ? `<div class="between mb8"><button class="ibtn" data-a="mPrev" aria-label="Mês anterior">${icon('back', 18)}</button><b>${monthName(ui.month)} ${ui.month.slice(0, 4)}</b><button class="ibtn" data-a="mNext" aria-label="Próximo mês" ${ui.month >= monthKey(t) ? 'disabled style="opacity:.3"' : ''}>${icon('next', 18)}</button></div>
        <div class="small mb8" style="text-align:center">${done.length} concluídas · ${done.reduce((a, x) => a + todoPts(x), 0)} pontos</div>` : ''}
      ${cards || `<div class="empty">${ui.tab === 'pend' ? 'Nenhuma tarefa pendente.' : 'Nada concluído neste mês.'}</div>`}
      ${ui.tab === 'pend' ? legendPrio() : ''}
      <button class="fab" data-a="new" aria-label="Nova tarefa">${icon('plus', 26)}</button>`,
    on: {
      tab: (d) => { ui.tab = d.v; refresh(); },
      mPrev: () => { ui.month = addMonths(ui.month, -1); refresh(); },
      mNext: () => { if (ui.month < monthKey(today())) { ui.month = addMonths(ui.month, 1); refresh(); } },
      toggle: (d) => toggleTodo(d.id),
      edit: (d) => openTask(d.id),
      new: () => openTask(null),
      pin: (d) => { let on; update((s2) => { const x = s2.todos.find((y) => y.id === d.id); x.home = !x.home; on = x.home; }); toast(on ? 'Colocada no Início' : 'Tirada do Início'); }
    }
  };
}
