import { get, update, LOJAS } from '../store.js';
import { header, icon, tabs, chips, dot, refresh, openSheet, closeSheet, renderSheet, toast } from '../ui.js';
import { addLog } from '../logic.js';
import { today, br, esc, uid, addDays, diffDays } from '../util.js';
import { LOJA_TABS } from './pessoas.js';

const ui = { tab: 'Todos' };
export function docStatus(d) {
  if (!d.validade) return ['#6B717C', 'Sem validade'];
  const n = diffDays(d.validade, today());
  return n < 0 ? ['#FF3B6B', 'Vencido há ' + -n + ' dia' + (n < -1 ? 's' : '')] : n <= 30 ? ['#F2C94C', 'Vence em ' + n + ' dia' + (n === 1 ? '' : 's')] : ['#2DB36A', 'Válido até ' + br(d.validade)];
}

export function render() {
  const s = get();
  const inTab = (d) => ui.tab === 'Todos' || d.loja === ui.tab || d.loja === 'Ambas';
  const list = s.docs.filter(inTab).sort((a, b) => (a.validade || '9').localeCompare(b.validade || '9'));
  const attention = (l) => s.docs.filter((d) => (l === 'Todos' || d.loja === l || d.loja === 'Ambas') && d.validade && diffDays(d.validade, today()) <= 30).length;
  return {
    html: `${header('Documentos', 'Alvarás, licenças e validades')}
      ${tabs(LOJA_TABS.map(([v, l]) => { const n = attention(v); return { v, label: l + (n ? ' · ' + n : ' ✓'), on: ui.tab === v, ok: !n }; }), 'tab')}
      <section class="card">
        ${list.map((d) => { const [c, txt] = docStatus(d); return `<div class="item">${dot(c, txt)}<button class="main" data-a="open" data-id="${d.id}"><div class="ttl">${esc(d.name)}</div><div class="meta">${esc(d.loja)} · ${esc(txt)}</div></button></div>`; }).join('') || '<div class="empty">Nenhum documento cadastrado.</div>'}
        <button class="add" data-a="new">${icon('plus', 18)} Novo documento</button>
      </section>
      <div class="tiny" style="padding:0 4px">Documentos que vencem em até 15 dias aparecem nos Avisos do dia.</div>`,
    on: {
      tab: (d) => { ui.tab = d.v; refresh(); },
      new: () => openDoc(null),
      open: (d) => openDoc(d.id)
    }
  };
}

function openDoc(id) {
  const ex = id ? get().docs.find((d) => d.id === id) : null;
  const d = ex ? { ...ex } : { name: '', loja: ui.tab === 'Todos' ? 'Ambas' : ui.tab, validade: addDays(today(), 365), obs: '' };
  const r = { on: false, nova: d.validade ? addDays(d.validade, 365) : addDays(today(), 365) };
  openSheet(() => ({
    html: `<div class="sheet-t">${ex ? 'Documento' : 'Novo documento'}</div>
      <div class="field"><input data-in="name" value="${esc(d.name)}" placeholder="Ex.: Alvará de funcionamento" maxlength="80"></div>
      <div class="field"><span class="lbl">Loja</span>${chips(['Ambas', ...LOJAS].map((l) => ({ v: l, label: l, on: d.loja === l })), 'loja')}</div>
      <div class="field"><label for="d-v">Validade</label><input id="d-v" type="date" data-in="validade" value="${d.validade}"></div>
      <div class="field"><label for="d-o">Observações</label><textarea id="d-o" data-in="obs" placeholder="Onde está, quem renova, custo…">${esc(d.obs)}</textarea></div>
      ${ex && r.on ? `<div class="card" style="background:#2E333A"><div class="field"><label for="d-n">Nova validade</label><input id="d-n" type="date" data-in="nova" value="${r.nova}"></div><button class="btn primary block" data-a="renewSave">Confirmar renovação</button></div>` : ''}
      ${ex && (ex.hist || []).length ? `<div class="lbl">Histórico</div>${ex.hist.map((h) => `<div class="tiny">${br(h.at)} · ${esc(h.what)}</div>`).join('')}` : ''}
      <div class="actions">${ex ? '<button class="btn danger" data-a="del">Excluir</button>' : ''}${ex && !r.on ? '<button class="btn" data-a="renew">Renovar</button>' : ''}<button class="btn primary" data-a="save">Salvar</button></div>`,
    on: {
      name: (v) => { d.name = v; }, validade: (v) => { d.validade = v; }, obs: (v) => { d.obs = v; }, nova: (v) => { r.nova = v; },
      loja: (x) => { d.loja = x.v; renderSheet(); },
      renew: () => { r.on = true; renderSheet(); },
      renewSave: () => {
        update((s2) => {
          const x = s2.docs.find((y) => y.id === id);
          const before = !x.validade || today() <= x.validade;
          (x.hist = x.hist || []).push({ at: today(), what: 'Renovado ' + (before ? 'antes de vencer' : 'depois de vencido') + ' · nova validade ' + br(r.nova) });
          if (before) s2.docsRenewed = (s2.docsRenewed || 0) + 1;
          addLog(s2, { id: 'doc:' + x.id + ':' + today(), title: 'Documento renovado · ' + x.name, cat: 'manut', pts: before ? 8 : 5, src: 'todo', due: x.validade, level: 'alta' });
          x.validade = r.nova;
        });
        closeSheet(); toast('Renovação registrada');
      },
      del: () => { if (!confirm('Excluir este documento?')) return; update((s2) => { s2.docs = s2.docs.filter((x) => x.id !== id); }); closeSheet(); },
      save: () => {
        if (!d.name.trim()) { toast('Escreva o nome do documento'); return; }
        update((s2) => {
          if (ex) Object.assign(s2.docs.find((x) => x.id === id), { name: d.name.trim(), loja: d.loja, validade: d.validade, obs: d.obs });
          else s2.docs.push({ id: uid(), name: d.name.trim(), loja: d.loja, validade: d.validade, obs: d.obs, hist: [] });
        });
        closeSheet(); toast('Salvo');
      }
    }
  }));
}
