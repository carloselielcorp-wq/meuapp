import { get, update, LOJAS } from '../store.js';
import { header, icon, tabs, chips, dot, bar, refresh, openSheet, closeSheet, renderSheet, toast, pctColor } from '../ui.js';
import { maintStatus, addLog, removeLog } from '../logic.js';
import { aiPriority, aiPoints } from '../ai.js';
import { today, br, esc, uid, addDays, monthKey, addMonths, monthName } from '../util.js';

const ui = { month: null, tab: 'open' };
const ST = { late: ['#FF3B6B', 'Atrasada'], soon: ['#F2C94C', 'Vence em breve'], ok: ['#2DB36A', 'No prazo'], wait: ['#6B8BB5', 'Aguardando'], done: ['#2DB36A', 'Concluída'] };
const effDue = (m) => m.newDue || m.due;

export function monthIndicator(mk) {
  const s = get();
  const t = today();
  const doneIn = s.maint.filter((m) => m.state === 'done' && monthKey(m.doneAt) === mk && !m.waited);
  const lateOpen = mk === monthKey(t) ? s.maint.filter((m) => m.state === 'open' && m.due < t) : [];
  const onTime = doneIn.filter((m) => m.doneAt <= m.due).length;
  const tot = doneIn.length + lateOpen.length;
  return { pct: tot ? Math.round((onTime / tot) * 100) : null, onTime, tot };
}

export function render() {
  const s = get();
  const t = today();
  const cur = monthKey(t);
  ui.month = ui.month || cur;
  const mk = ui.month;
  const ind = monthIndicator(mk);
  const nav = `<div class="between mb8"><button class="ibtn" data-a="prev" aria-label="Mês anterior">${icon('back', 18)}</button><b>${monthName(mk)} ${mk.slice(0, 4)}</b><button class="ibtn" data-a="next" aria-label="Próximo mês" ${mk >= cur ? 'disabled style="opacity:.3"' : ''}>${icon('next', 18)}</button></div>`;
  const indCard = `<section class="card"><div class="between"><span class="small">No prazo ${mk === cur ? 'neste mês' : 'em ' + monthName(mk).toLowerCase()}</span><b style="color:${ind.pct === null ? '#9AA0AA' : pctColor(ind.pct)}">${ind.pct === null ? '—' : ind.pct + '%'}</b></div>
    <div class="mt8">${bar(ind.pct || 0, pctColor(ind.pct || 0), 5)}</div>
    <div class="tiny mt8">${ind.onTime} de ${ind.tot} no prazo · aguardando algo fora do seu controle não conta</div></section>`;

  const row = (m, ro) => {
    const st = maintStatus(m);
    const meta = st === 'done' ? (m.doneAt <= m.due ? 'Resolvida no prazo' : 'Resolvida com atraso') + ' · ' + br(m.doneAt)
      : st === 'wait' ? (m.reason || 'Aguardando') + ' · nova previsão ' + br(m.newDue)
      : (st === 'late' ? 'Atrasada · prazo ' : 'Prazo ') + br(m.due);
    return `<div class="item">${dot(ST[st][0], ST[st][1])}<${ro ? 'div' : 'button'} class="main" ${ro ? '' : `data-a="open" data-id="${m.id}"`}><div class="ttl">${esc(m.title)}</div><div class="meta">${esc(m.loja)} · ${esc(meta)}</div></${ro ? 'div' : 'button'}></div>`;
  };

  let body;
  if (mk === cur) {
    const open = s.maint.filter((m) => m.state === 'open').sort((a, b) => a.due.localeCompare(b.due));
    const wait = s.maint.filter((m) => m.state === 'wait').sort((a, b) => effDue(a).localeCompare(effDue(b)));
    const done = s.maint.filter((m) => m.state === 'done' && monthKey(m.doneAt) === cur).sort((a, b) => b.doneAt.localeCompare(a.doneAt));
    const list = ui.tab === 'open' ? open : ui.tab === 'wait' ? wait : done;
    body = `${tabs([{ v: 'open', label: 'Abertas · ' + open.length, on: ui.tab === 'open' }, { v: 'wait', label: 'Aguardando · ' + wait.length, on: ui.tab === 'wait' }, { v: 'done', label: 'Concluídas · ' + done.length, on: ui.tab === 'done' }], 'tab')}
      <section class="card">${list.map((m) => row(m)).join('') || '<div class="empty">Nada aqui.</div>'}
      ${ui.tab === 'open' ? `<button class="add" data-a="new">${icon('plus', 18)} Nova manutenção</button>` : ''}</section>`;
  } else {
    const resolved = s.maint.filter((m) => m.state === 'done' && monthKey(m.doneAt) === mk);
    const waits = s.maint.filter((m) => (m.hist || []).some((h) => monthKey(h.at) === mk && h.what.startsWith('Aguardando')));
    body = `<section class="card"><div class="card-h"><span class="t">Resolvidas</span><span class="small">${resolved.length}</span></div>${resolved.map((m) => row(m, true)).join('') || '<div class="empty">Nada resolvido neste mês.</div>'}</section>
      <section class="card"><div class="card-h"><span class="t">Aguardaram algo fora do controle</span><span class="small">${waits.length}</span></div>
      ${waits.map((m) => `<div class="item">${dot(ST.wait[0])}<div class="main"><div class="ttl">${esc(m.title)}</div><div class="meta">${esc(m.loja)} · ${(m.hist || []).filter((h) => monthKey(h.at) === mk && h.what.startsWith('Aguardando')).map((h) => esc(h.what.replace('Aguardando: ', '')) + ' (' + br(h.at) + ')').join(', ')}</div></div></div>`).join('') || '<div class="empty">Nenhum registro.</div>'}</section>`;
  }
  return {
    html: `${header('Manutenção', 'Prazos, pendências e histórico')}${nav}${indCard}${body}`,
    on: {
      prev: () => { ui.month = addMonths(ui.month, -1); refresh(); },
      next: () => { if (ui.month < monthKey(today())) { ui.month = addMonths(ui.month, 1); refresh(); } },
      tab: (d) => { ui.tab = d.v; refresh(); },
      new: () => openMaint(null),
      open: (d) => openMaint(d.id)
    }
  };
}

function openMaint(id) {
  const s = get();
  const ex = id ? s.maint.find((m) => m.id === id) : null;
  const d = ex ? { title: ex.title, loja: ex.loja, due: ex.due } : { title: '', loja: LOJAS[0], due: addDays(today(), 7) };
  const w = { on: false, reason: '', newDue: addDays(today(), 30) };
  openSheet(() => {
    const m = ex ? get().maint.find((x) => x.id === id) : null;
    return {
      html: `<div class="sheet-t">${ex ? 'Manutenção' : 'Nova manutenção'}</div>
        <div class="field"><input data-in="title" value="${esc(d.title)}" placeholder="O que precisa de manutenção?" maxlength="120"></div>
        <div class="field"><span class="lbl">Loja</span>${chips(LOJAS.map((l) => ({ v: l, label: l, on: d.loja === l })), 'loja')}</div>
        <div class="field"><label for="m-d">Prazo</label><input id="m-d" type="date" data-in="due" value="${d.due}"></div>
        ${m && m.state === 'wait' ? `<div class="card" style="background:#2E333A"><div class="small">Aguardando: <b style="color:#F2F3F5">${esc(m.reason)}</b> · nova previsão ${br(m.newDue)}</div></div>` : ''}
        ${m && m.state !== 'done' && w.on ? `<div class="card" style="background:#2E333A"><div class="lbl">Aguardando algo fora do meu controle</div>
          <div class="field"><input data-in="reason" value="${esc(w.reason)}" placeholder="Motivo (ex.: peça em falta)"></div>
          <div class="field"><label for="m-n">Nova previsão</label><input id="m-n" type="date" data-in="newDue" value="${w.newDue}"></div>
          <button class="btn block" data-a="waitSave">Registrar espera</button><div class="tiny mt8">Fica registrado, mas não pesa no indicador do mês.</div></div>` : ''}
        ${m && (m.hist || []).length ? `<div class="lbl mt12">Histórico</div>${m.hist.map((h) => `<div class="tiny">${br(h.at)} · ${esc(h.what)}</div>`).join('')}` : ''}
        <div class="actions" style="flex-wrap:wrap">
          ${m && m.state !== 'done' && !w.on ? `<button class="btn" data-a="wait">${m.state === 'wait' ? 'Atualizar espera' : 'Aguardando…'}</button>` : ''}
          ${m && m.state === 'wait' ? '<button class="btn" data-a="resume">Retomar</button>' : ''}
          ${m && m.state !== 'done' ? '<button class="btn primary" data-a="done">Concluir</button>' : ''}
          ${m && m.state === 'done' ? '<button class="btn" data-a="reopen">Reabrir</button>' : ''}
        </div>
        <div class="actions">${ex ? '<button class="btn danger" data-a="del">Excluir</button>' : ''}<button class="btn ${ex ? '' : 'primary'}" data-a="save">Salvar</button></div>`,
      on: {
        title: (v) => { d.title = v; }, due: (v) => { d.due = v; }, reason: (v) => { w.reason = v; }, newDue: (v) => { w.newDue = v; },
        loja: (x) => { d.loja = x.v; renderSheet(); },
        wait: () => { w.on = true; if (m && m.reason) { w.reason = m.reason; w.newDue = m.newDue; } renderSheet(); },
        waitSave: () => {
          if (!w.reason.trim()) { toast('Escreva o motivo'); return; }
          update((s2) => { const x = s2.maint.find((y) => y.id === id); x.state = 'wait'; x.waited = true; x.reason = w.reason.trim(); x.newDue = w.newDue; (x.hist = x.hist || []).push({ at: today(), what: 'Aguardando: ' + x.reason + ' · previsão ' + br(w.newDue) }); });
          w.on = false; toast('Espera registrada');
        },
        resume: () => update((s2) => { const x = s2.maint.find((y) => y.id === id); x.state = 'open'; if (x.newDue) x.due = x.newDue; (x.hist = x.hist || []).push({ at: today(), what: 'Retomada' }); }),
        done: () => {
          update((s2) => {
            const x = s2.maint.find((y) => y.id === id);
            x.state = 'done'; x.doneAt = today(); (x.hist = x.hist || []).push({ at: today(), what: 'Concluída' });
            const lv = aiPriority(x.title, x.due);
            addLog(s2, { id: 'maint:' + x.id, title: 'Manutenção · ' + x.title, cat: 'manut', pts: aiPoints(x.title, lv), src: 'todo', due: x.newDue || x.due, level: lv });
          });
          closeSheet(); toast('Manutenção concluída');
        },
        reopen: () => update((s2) => { const x = s2.maint.find((y) => y.id === id); x.state = 'open'; x.doneAt = ''; removeLog(s2, 'maint:' + x.id); (x.hist = x.hist || []).push({ at: today(), what: 'Reaberta' }); }),
        del: () => { if (!confirm('Excluir esta manutenção e o histórico dela?')) return; update((s2) => { s2.maint = s2.maint.filter((x) => x.id !== id); removeLog(s2, 'maint:' + id); }); closeSheet(); },
        save: () => {
          if (!d.title.trim() || !d.due) { toast('Preencha o que é e o prazo'); return; }
          update((s2) => {
            if (ex) Object.assign(s2.maint.find((x) => x.id === id), { title: d.title.trim(), loja: d.loja, due: d.due });
            else s2.maint.push({ id: uid(), title: d.title.trim(), loja: d.loja, due: d.due, state: 'open', reason: '', newDue: '', doneAt: '', hist: [{ at: today(), what: 'Aberta' }] });
          });
          closeSheet(); toast('Salvo');
        }
      }
    };
  });
}
