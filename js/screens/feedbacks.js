import { get, update, LOJAS } from '../store.js';
import { header, icon, tabs, chips, circle, refresh, openSheet, closeSheet, renderSheet, toast } from '../ui.js';
import { fbKey, fbPending, addLog, removeLog } from '../logic.js';
import { today, esc, uid, monthKey, monthName, br } from '../util.js';
import { LOJA_TABS } from './pessoas.js';

const ui = { tab: 'Todos' };

export function render() {
  const s = get();
  const lojas = ui.tab === 'Todos' ? LOJAS : [ui.tab];
  const mk = monthKey(today());
  const cards = lojas.map((l) => {
    const team = s.team[l] || [];
    const pend = team.filter((p) => !s.fb[fbKey(p.id)]).length;
    return `<section class="card"><div class="card-h"><span class="t">${esc(l)}</span>${!team.length ? '' : !pend ? `<span class="small green">${icon('check', 14)} tudo ok</span>` : `<span class="small">${pend} pendente${pend === 1 ? '' : 's'}</span>`}</div>
      ${team.map((p) => { const v = s.fb[fbKey(p.id)]; return `<div class="item ${v ? 'done' : ''}"><div class="main"><div class="ttl" style="text-decoration:none">${esc(p.n)}</div><div class="meta">${esc(p.f)}${v ? ' · feito ' + br(v) : ''}</div></div>${circle(!!v, 'fb', `data-id="${p.id}"`, (v ? 'Desmarcar feedback de ' : 'Marcar feedback de ') + p.n)}</div>`; }).join('') || '<div class="empty">Nenhum colaborador cadastrado.</div>'}
      <button class="add" data-a="team" data-l="${esc(l)}">${icon('gear', 18)} Editar equipe</button></section>`;
  }).join('');
  return {
    html: `${header('Feedbacks', 'Feedbacks de ' + monthName(mk).toLowerCase() + ' · um por pessoa no mês')}
      ${tabs(LOJA_TABS.map(([v, l]) => { const n = fbPending(v === 'Todos' ? null : v); return { v, label: l + (n ? ' · ' + n : ' ✓'), on: ui.tab === v, ok: !n }; }), 'tab')}
      ${cards}`,
    on: {
      tab: (d) => { ui.tab = d.v; refresh(); },
      fb: (d) => update((s2) => {
        const k = fbKey(d.id);
        const p = Object.values(s2.team).flat().find((x) => x.id === d.id);
        if (s2.fb[k]) { delete s2.fb[k]; removeLog(s2, 'fb:' + k); }
        else { s2.fb[k] = today(); addLog(s2, { id: 'fb:' + k, title: 'Feedback · ' + (p ? p.n : ''), cat: 'equipe', pts: 4, src: 'fb', level: 'media' }); }
      }),
      team: (d) => openTeam(d.l)
    }
  };
}

function openTeam(loja) {
  const st = { name: '', role: get().roles[0] || '', newRole: '', roles: false };
  openSheet(() => {
    const s = get();
    const team = s.team[loja] || [];
    return {
      html: `<div class="sheet-t">Equipe · ${esc(loja)}</div>
        ${team.map((p) => `<div class="item"><div class="main"><div class="ttl">${esc(p.n)}</div><div class="meta">${esc(p.f)}</div></div><button class="ibtn" data-a="rm" data-id="${p.id}" aria-label="Remover ${esc(p.n)}">×</button></div>`).join('') || '<div class="empty">Ninguém ainda.</div>'}
        <div class="lbl mt12">Adicionar pessoa</div>
        <div class="field"><input id="tm-n" data-in="name" data-enter="add" value="${esc(st.name)}" placeholder="Nome" maxlength="60"></div>
        <div class="field">${chips(s.roles.map((r) => ({ v: r, label: r, on: st.role === r, danger: st.roles, x: st.roles })), st.roles ? 'rmRole' : 'role')}</div>
        <div class="row mb8"><button class="pill" data-a="rolesToggle">${st.roles ? 'Pronto' : 'Editar funções'}</button></div>
        ${st.roles ? `<div class="row"><input data-in="newRole" data-enter="addRole" value="${esc(st.newRole)}" placeholder="Nova função"><button class="btn" data-a="addRole">Criar</button></div>` : ''}
        <div class="actions"><button class="btn" data-a="close">Fechar</button><button class="btn primary" data-a="add">Adicionar</button></div>`,
      on: {
        name: (v) => { st.name = v; },
        newRole: (v) => { st.newRole = v; },
        role: (x) => { st.role = x.v; renderSheet(); },
        rolesToggle: () => { st.roles = !st.roles; renderSheet(); },
        addRole: () => { const r = st.newRole.trim(); if (!r) return; update((s2) => { if (!s2.roles.includes(r)) s2.roles.push(r); }); st.role = r; st.newRole = ''; },
        rmRole: (x) => { if (confirm('Remover a função "' + x.v + '"? Quem já tem essa função continua com ela.')) update((s2) => { s2.roles = s2.roles.filter((r) => r !== x.v); }); },
        rm: (x) => { if (confirm('Remover esta pessoa da equipe?')) update((s2) => { s2.team[loja] = s2.team[loja].filter((p) => p.id !== x.id); }); },
        add: () => {
          const n = st.name.trim();
          if (!n) { toast('Escreva o nome'); return; }
          update((s2) => { s2.team[loja].push({ id: uid(), n, f: st.role || 'Colaborador' }); });
          st.name = '';
          toast(n + ' adicionado(a)');
          setTimeout(() => document.getElementById('tm-n')?.focus(), 30);
        },
        close: () => closeSheet()
      }
    };
  });
}
