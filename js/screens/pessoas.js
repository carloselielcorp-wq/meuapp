import { get, update, LOJAS } from '../store.js';
import { header, icon, tabs, chips, circle, dot, refresh, openSheet, closeSheet, renderSheet, toast } from '../ui.js';
import { addLog, removeLog } from '../logic.js';
import { aiPriority, PRIO } from '../ai.js';
import { today, br, esc, uid, addDays, diffDays } from '../util.js';

const ui = { pass: { tab: 'Todos', hist: false }, ape: { tab: 'Todos', hist: false } };
export const LOJA_TABS = [['Lagoa Mall', 'Lagoa'], ['Parnamirim', 'Parnamirim'], ['Todos', 'Todos']];

const types = (kind) => (kind === 'pass' ? ['pass'] : ['ape35', 'ape85']);
const label = (p) => (p.type === 'pass' ? 'Passaporte' : 'APE ' + (p.type === 'ape35' ? '35' : '85') + ' dias');

function dueText(p) {
  const n = diffDays(p.due, today());
  return n < 0 ? 'Atrasado ' + -n + ' dia' + (n < -1 ? 's' : '') : n === 0 ? 'Vence hoje' : 'Faltam ' + n + ' dia' + (n > 1 ? 's' : '') + ' · ' + br(p.due);
}
const levelOf = (p) => { const n = diffDays(p.due, today()); return n <= 0 ? 'urgente' : n <= 2 ? 'alta' : n <= 7 ? 'media' : 'baixa'; };

export function render(kind) {
  const s = get();
  const st = ui[kind];
  const all = s.people.filter((p) => types(kind).includes(p.type));
  const inTab = (p) => st.tab === 'Todos' || p.loja === st.tab;
  const pend = all.filter((p) => !p.done && inTab(p)).sort((a, b) => a.due.localeCompare(b.due));
  const done = all.filter((p) => p.done && inTab(p)).sort((a, b) => (b.doneAt || '').localeCompare(a.doneAt || ''));
  const count = (l) => all.filter((p) => !p.done && (l === 'Todos' || p.loja === l)).length;
  const title = kind === 'pass' ? 'Passaporte' : 'APE';
  const row = (p) => `<div class="item ${p.done ? 'done' : ''}">${dot(p.done ? '#4A4F58' : PRIO[levelOf(p)].color, '')}
    <button class="main" data-a="edit" data-id="${p.id}"><div class="ttl">${esc(p.name)}</div><div class="meta">${[st.tab === 'Todos' ? p.loja : '', kind === 'ape' ? label(p) : '', p.done ? 'Feito ' + br(p.doneAt) : dueText(p)].filter(Boolean).map(esc).join(' · ')}</div></button>
    ${circle(p.done, 'toggle', `data-id="${p.id}"`, p.done ? 'Desmarcar' : 'Marcar como feito')}</div>`;

  return {
    html: `${header(title, kind === 'pass' ? 'Pessoas, loja e prazo' : 'Avaliação de 35 e 85 dias após a admissão')}
      ${tabs(LOJA_TABS.map(([v, l]) => { const n = count(v); return { v, label: l + (n ? ' · ' + n : ' ✓'), on: st.tab === v, ok: !n }; }), 'tab')}
      <section class="card">
        ${pend.map(row).join('') || `<div class="empty green">${icon('check', 16)} Nada pendente</div>`}
        <button class="add" data-a="new">${icon('plus', 18)} Cadastrar pessoa</button>
      </section>
      ${done.length ? `<button class="link" data-a="hist">${icon('chev', 14)} ${st.hist ? 'Esconder' : 'Ver'} concluídos (${done.length})</button>
        ${st.hist ? `<section class="card mt8">${done.map(row).join('')}</section>` : ''}` : ''}`,
    on: {
      tab: (d) => { st.tab = d.v; refresh(); },
      hist: () => { st.hist = !st.hist; refresh(); },
      new: () => openPerson(kind, null, st.tab !== 'Todos' ? st.tab : LOJAS[0]),
      edit: (d) => openPerson(kind, d.id),
      toggle: (d) => update((s2) => {
        const p = s2.people.find((x) => x.id === d.id);
        p.done = !p.done;
        p.doneAt = p.done ? today() : '';
        const lid = 'people:' + p.id;
        if (p.done) {
          const lv = levelOf({ ...p, due: p.due });
          addLog(s2, { id: lid, title: label(p) + ' · ' + p.name, cat: 'equipe', pts: lv === 'urgente' ? 9 : lv === 'alta' ? 7 : 5, src: 'todo', due: p.due, level: lv });
        } else removeLog(s2, lid);
      })
    }
  };
}

function openPerson(kind, id, loja) {
  const s = get();
  const ex = id ? s.people.find((p) => p.id === id) : null;
  const d = ex ? { ...ex } : { name: '', loja, type: kind === 'pass' ? 'pass' : 'ape35', adm: today(), due: kind === 'pass' ? addDays(today(), 7) : addDays(today(), 35), done: false, doneAt: '' };
  const calc = () => { if (d.type !== 'pass' && d.adm) d.due = addDays(d.adm, d.type === 'ape35' ? 35 : 85); };
  openSheet(() => ({
    html: `<div class="sheet-t">${ex ? 'Editar' : 'Cadastrar'} · ${kind === 'pass' ? 'Passaporte' : 'APE'}</div>
      <div class="field"><label for="p-n">Nome</label><input id="p-n" data-in="name" value="${esc(d.name)}" placeholder="Nome da pessoa" maxlength="80"></div>
      <div class="field"><span class="lbl">Loja</span>${chips(LOJAS.map((l) => ({ v: l, label: l, on: d.loja === l })), 'loja')}</div>
      ${kind === 'ape' ? `<div class="field"><span class="lbl">Avaliação</span>${chips([{ v: 'ape35', label: '35 dias', on: d.type === 'ape35' }, { v: 'ape85', label: '85 dias', on: d.type === 'ape85' }], 'type')}</div>
        <div class="grid2"><div class="field"><label for="p-a">Admissão</label><input id="p-a" type="date" data-in="adm" value="${d.adm}"></div>
        <div class="field"><span class="lbl">Prazo (automático)</span><div style="padding:12px 0;font-weight:600">${br(d.due)}</div></div></div>`
        : `<div class="field"><label for="p-d">Prazo</label><input id="p-d" type="date" data-in="due" value="${d.due}"></div>`}
      <div class="actions">${ex ? '<button class="btn danger" data-a="del">Excluir</button>' : ''}<button class="btn primary" data-a="save">Salvar</button></div>`,
    on: {
      name: (v) => { d.name = v; },
      due: (v) => { d.due = v; },
      adm: (v) => { d.adm = v; calc(); renderSheet(); document.getElementById('p-a')?.focus(); },
      loja: (x) => { d.loja = x.v; renderSheet(); },
      type: (x) => { d.type = x.v; calc(); renderSheet(); },
      del: () => { if (!confirm('Excluir esta pessoa da lista?')) return; update((s2) => { s2.people = s2.people.filter((p) => p.id !== id); removeLog(s2, 'people:' + id); }); closeSheet(); },
      save: () => {
        if (!d.name.trim() || !d.due) { toast('Preencha nome e prazo'); return; }
        update((s2) => { if (ex) Object.assign(s2.people.find((p) => p.id === id), d); else s2.people.push({ ...d, name: d.name.trim(), id: uid() }); });
        closeSheet(); toast('Salvo');
      }
    }
  }));
}
export { aiPriority };
