import { get, update, LOJAS } from '../store.js';
import { header, icon, chips, refresh, openSheet, closeSheet, renderSheet, toast } from '../ui.js';
import { occurrences } from '../logic.js';
import { today, br, esc, monthKey, addMonths, monthName, monthLen, dow, addDays, uid, longDate } from '../util.js';
import { openTask } from './tasksheet.js';

export const TYPES = {
  reuniao: ['Reunião', '#5B9BFF'],
  evento: ['Evento', '#A47BFF'],
  compromisso: ['Compromisso', '#F2B630'],
  visita: ['Visita', '#2DB3A6'],
  tarefa: ['Tarefa do To Do', '#FF8A3D'],
  recorrente: ['Recorrente', '#E5484D']
};
const ui = { month: null, sel: null, filter: 'all' };

export function eventsBetween(a, b) {
  const s = get();
  const out = [];
  for (const e of s.agenda) if (e.date >= a && e.date <= b) out.push({ ...e, src: 'agenda' });
  for (const t of s.todos) if (t.date && t.time && t.date >= a && t.date <= b) out.push({ id: t.id, title: t.title, date: t.date, time: t.time, type: 'tarefa', loja: t.loja, src: 'todo', done: t.done });
  for (const o of occurrences(a, b)) if (o.r.cal) out.push({ id: o.key, title: o.r.t, date: o.due, time: '', type: 'recorrente', src: 'rec', done: o.done });
  return out.sort((x, y) => (x.date + (x.time || '99')).localeCompare(y.date + (y.time || '99')));
}

export function render() {
  const t = today();
  ui.month = ui.month || monthKey(t);
  ui.sel = ui.sel || t;
  const mk = ui.month;
  const first = mk + '-01';
  const len = monthLen(mk);
  const start = addDays(first, -dow(first));
  const end = addDays(mk + '-' + String(len).padStart(2, '0'), 6 - dow(mk + '-' + String(len).padStart(2, '0')));
  const all = eventsBetween(start, end).filter((e) => ui.filter === 'all' || e.type === ui.filter);
  const byDay = {};
  for (const e of all) (byDay[e.date] = byDay[e.date] || []).push(e);
  let cells = '';
  for (let d = start; d <= end; d = addDays(d, 1)) {
    const ev = byDay[d] || [];
    const types = [...new Set(ev.map((e) => e.type))].slice(0, 3);
    cells += `<button class="${d.slice(0, 7) !== mk ? 'out' : ''} ${d === t ? 'today' : ''} ${d === ui.sel ? 'sel' : ''}" data-a="day" data-d="${d}" aria-label="${br(d)}${ev.length ? ', ' + ev.length + ' compromissos' : ''}">
      <span>${Number(d.slice(8))}</span><span class="dots">${types.map((ty) => `<i style="background:${TYPES[ty][1]}"></i>`).join('')}</span></button>`;
  }
  const dayList = byDay[ui.sel] || [];
  const filters = [{ v: 'all', label: 'Todos', on: ui.filter === 'all' }].concat(Object.entries(TYPES).map(([k, v]) => ({ v: k, label: v[0].replace(' do To Do', 's'), color: v[1], on: ui.filter === k })));

  return {
    html: `${header('Agenda', 'Eventos, reuniões e compromissos')}
      <section class="card">
        <div class="between mb8"><button class="ibtn" data-a="prev" aria-label="Mês anterior">${icon('back', 18)}</button>
          <button data-a="todayBtn" style="font-weight:700">${monthName(mk)} ${mk.slice(0, 4)}</button>
          <button class="ibtn" data-a="next" aria-label="Próximo mês">${icon('next', 18)}</button></div>
        <div class="cal">${['S', 'T', 'Q', 'Q', 'S', 'S', 'D'].map((x) => `<div class="wd">${x}</div>`).join('')}${cells}</div>
      </section>
      <div class="mb8" style="overflow-x:auto">${chips(filters, 'filter')}</div>
      <section class="card">
        <div class="card-h"><span class="t">${longDate(ui.sel)}</span></div>
        ${dayList.map((e) => `<div class="item ${e.done ? 'done' : ''}"><span class="dot" style="background:${TYPES[e.type][1]}"></span>
          <button class="main" data-a="open" data-id="${e.id}" data-src="${e.src}"><div class="ttl">${esc(e.title)}</div><div class="meta">${[e.time || 'Dia todo', TYPES[e.type][0], e.loja].filter(Boolean).map(esc).join(' · ')}</div></button></div>`).join('') || '<div class="empty">Nada marcado neste dia.</div>'}
      </section>
      <button class="fab" data-a="new" aria-label="Novo compromisso">${icon('plus', 26)}</button>`,
    on: {
      prev: () => { ui.month = addMonths(ui.month, -1); refresh(); },
      next: () => { ui.month = addMonths(ui.month, 1); refresh(); },
      todayBtn: () => { ui.month = monthKey(today()); ui.sel = today(); refresh(); },
      day: (d) => { ui.sel = d.d; if (d.d.slice(0, 7) !== ui.month) ui.month = d.d.slice(0, 7); refresh(); },
      filter: (d) => { ui.filter = d.v; refresh(); },
      new: () => openEvent(null, ui.sel),
      open: (d) => {
        if (d.src === 'agenda') openEvent(d.id);
        else if (d.src === 'todo') openTask(d.id);
        else toast('Tarefa recorrente: marque como feita no Início. Para mudar, vá em Configurações.');
      }
    }
  };
}

export function openEvent(id, date) {
  const s = get();
  const ex = id ? s.agenda.find((e) => e.id === id) : null;
  const d = ex ? { ...ex } : { title: '', date: date || today(), time: '', type: 'reuniao', loja: '', notes: '' };
  openSheet(() => ({
    html: `<div class="sheet-t">${ex ? 'Editar' : 'Novo na agenda'}</div>
      <div class="field"><input id="e-title" data-in="title" value="${esc(d.title)}" placeholder="Título" maxlength="120"></div>
      <div class="field"><span class="lbl">Tipo</span>${chips(['reuniao', 'evento', 'compromisso', 'visita'].map((k) => ({ v: k, label: TYPES[k][0], color: TYPES[k][1], on: d.type === k })), 'type')}</div>
      <div class="grid2"><div class="field"><label for="e-date">Data</label><input id="e-date" type="date" data-in="date" value="${d.date}"></div>
      <div class="field"><label for="e-time">Horário</label><input id="e-time" type="time" data-in="time" value="${esc(d.time)}"></div></div>
      <div class="field"><span class="lbl">Loja</span>${chips([{ v: '', label: 'Nenhuma', on: !d.loja }].concat(LOJAS.map((l) => ({ v: l, label: l, on: d.loja === l }))), 'loja')}</div>
      <div class="field"><label for="e-notes">Observações</label><textarea id="e-notes" data-in="notes">${esc(d.notes)}</textarea></div>
      <div class="actions">${ex ? '<button class="btn danger" data-a="del">Excluir</button>' : ''}<button class="btn primary" data-a="save">Salvar</button></div>`,
    on: {
      title: (v) => { d.title = v; }, date: (v) => { d.date = v; }, time: (v) => { d.time = v; }, notes: (v) => { d.notes = v; },
      type: (x) => { d.type = x.v; renderSheet(); },
      loja: (x) => { d.loja = x.v; renderSheet(); },
      del: () => { if (!confirm('Excluir da agenda?')) return; update((s2) => { s2.agenda = s2.agenda.filter((e) => e.id !== id); }); closeSheet(); },
      save: () => {
        if (!d.title.trim() || !d.date) { toast('Preencha título e data'); return; }
        update((s2) => {
          if (ex) Object.assign(s2.agenda.find((e) => e.id === id), d);
          else s2.agenda.push({ ...d, id: uid(), title: d.title.trim(), createdAt: today() });
        });
        ui.sel = d.date; ui.month = d.date.slice(0, 7);
        closeSheet(); toast('Salvo na agenda');
      }
    }
  }));
}
