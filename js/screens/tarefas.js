import { get, update, exportJSON, importJSON, addSample, resetAll, LOJAS } from '../store.js';
import { header, icon, tabs, chips, sw, refresh, openSheet, closeSheet, renderSheet, toast } from '../ui.js';
import { allCats, catOf } from '../ai.js';
import { esc, uid, DOW_SHORT, DOW_FULL, today } from '../util.js';
import { APP_VERSION } from '../version.js';

const ui = { tab: 'daily' };
const KIND = { daily: 'Diárias', weekly: 'Semanais', monthly: 'Mensais' };

export const mdayLabel = (m) => (m === 'last' ? 'Último dia do mês' : m === 'lastfri' ? 'Última sexta-feira do mês' : 'Dia ' + m);
function recMeta(r) {
  const p = [];
  if (r.kind === 'daily') p.push(r.days.every(Boolean) ? 'Todos os dias' : r.days.map((on, i) => (on ? DOW_SHORT[i] : '')).filter(Boolean).join(', '));
  if (r.kind === 'weekly') p.push('Toda ' + DOW_FULL[r.wday]);
  if (r.kind === 'monthly') p.push(mdayLabel(r.mday));
  if (r.time) p.push(r.time);
  p.push(r.pts + ' pts');
  if (r.imp) p.push('aviso');
  if (r.cal) p.push('na Agenda');
  return p.join(' · ');
}

export function render() {
  const s = get();
  let body = '';
  if (ui.tab !== 'app') {
    const list = s.recurring.filter((r) => r.kind === ui.tab);
    body = `<section class="card">
      ${list.map((r) => `<div class="item ${r.on ? '' : 'done'}"><span class="dot" style="background:${catOf(r.cat)[1]}"></span>
        <button class="main" data-a="edit" data-id="${r.id}"><div class="ttl" style="${r.on ? '' : 'text-decoration:none'}">${esc(r.t)}</div><div class="meta">${esc(recMeta(r))}</div></button>
        ${sw(r.on, 'onoff', (r.on ? 'Desativar ' : 'Ativar ') + r.t, `data-id="${r.id}"`)}</div>`).join('') || '<div class="empty">Nenhuma tarefa aqui.</div>'}
      <button class="add" data-a="new">${icon('plus', 18)} Nova tarefa ${KIND[ui.tab].toLowerCase().slice(0, -1)}</button></section>
      <section class="card small" style="line-height:1.5">A cor de prioridade de cada ocorrência é julgada pela IA pelo texto e pelo prazo (quanto mais perto do prazo, mais alta). Os pontos de 1 a 10 você define aqui. Tarefas com "aviso" aparecem nos Avisos do dia.</section>`;
  } else {
    const reqs = s.requests;
    body = `<section class="card"><div class="card-h"><span class="t">Backup dos seus dados</span></div>
        <div class="small mb8" style="line-height:1.5">Seus dados ficam salvos neste aparelho. Faça um backup de vez em quando e antes de trocar de celular.</div>
        <div class="grid2"><button class="btn" data-a="export">${icon('down', 18)} Exportar</button><label class="btn" for="imp">Importar<input id="imp" type="file" accept="application/json,.json" data-ch="import" hidden></label></div>
      </section>
      <section class="card"><div class="card-h"><span class="t">Pedidos de melhoria</span><span class="small">${reqs.length}</span></div>
        ${reqs.length ? reqs.map((r, i) => `<div class="item"><div class="main"><div class="ttl">${esc(r.text)}</div><div class="meta">${esc(r.date.split('-').reverse().join('/'))}</div></div><button class="ibtn" data-a="delReq" data-i="${i}" aria-label="Remover pedido">×</button></div>`).join('')
        + `<button class="btn block mt12" data-a="copyReq">Copiar lista para levar ao Claude</button>` : '<div class="small">O que você pedir no Assistente e ele não conseguir fazer sozinho fica anotado aqui.</div>'}
      </section>
      <section class="card"><div class="card-h"><span class="t">Perfil</span></div>
        <div class="grid2"><div class="field"><label for="ini">Iniciais</label><input id="ini" maxlength="3" value="${esc(s.user.initials)}" data-ch="initials"></div>
        <div class="field"><label for="nm">Nome</label><input id="nm" value="${esc(s.user.name)}" data-ch="name" placeholder="Opcional"></div></div>
      </section>
      <section class="card"><div class="card-h"><span class="t">Outros</span></div>
        <button class="btn block mb8" data-a="sample">Carregar dados de exemplo</button>
        <button class="btn block danger" data-a="reset">Apagar todos os dados</button>
        <div class="tiny mt12">Versão ${APP_VERSION} · seus dados ficam só neste aparelho</div>
      </section>`;
  }
  return {
    html: `${header('Configurações', 'Tarefas recorrentes, backup e app')}
      ${tabs([...Object.entries(KIND).map(([v, l]) => ({ v, label: l, on: ui.tab === v })), { v: 'app', label: 'App', on: ui.tab === 'app' }], 'tab')}
      ${body}`,
    on: {
      tab: (d) => { ui.tab = d.v; refresh(); },
      onoff: (d) => update((s2) => { const r = s2.recurring.find((x) => x.id === d.id); r.on = !r.on; }),
      edit: (d) => openRec(d.id),
      new: () => openRec(null, ui.tab),
      export: () => {
        const blob = new Blob([exportJSON()], { type: 'application/json' });
        const a = document.createElement('a');
        a.href = URL.createObjectURL(blob);
        a.download = 'minha-rotina-backup-' + today() + '.json';
        document.body.appendChild(a); a.click(); a.remove();
        toast('Backup baixado');
      },
      import: (_, __, el) => {
        const f = el.files && el.files[0];
        if (!f) return;
        f.text().then((txt) => {
          if (!confirm('Substituir os dados deste aparelho pelos do backup?')) return;
          try { importJSON(txt); toast('Backup importado'); } catch (e) { toast(e.message || 'Arquivo inválido'); }
        });
      },
      initials: (v) => update((s2) => { s2.user.initials = v.toUpperCase().slice(0, 3); }),
      name: (v) => update((s2) => { s2.user.name = v; }),
      delReq: (d) => update((s2) => { s2.requests.splice(Number(d.i), 1); }),
      copyReq: () => {
        const txt = 'Pedidos de melhoria do app Minha Rotina:\n' + get().requests.map((r, i) => (i + 1) + '. ' + r.text).join('\n');
        (navigator.clipboard ? navigator.clipboard.writeText(txt) : Promise.reject()).then(() => toast('Lista copiada'), () => prompt('Copie a lista:', txt));
      },
      sample: () => { if (confirm('Acrescentar dados de exemplo? Nada do que você já tem será apagado.')) { addSample(); toast('Exemplos adicionados'); } },
      reset: () => {
        if (!confirm('Apagar TODOS os dados deste aparelho? Faça um backup antes.')) return;
        if (prompt('Para confirmar, digite APAGAR') !== 'APAGAR') return;
        resetAll(); toast('Dados apagados');
      }
    }
  };
}

function openRec(id, kind) {
  const s = get();
  const ex = id ? s.recurring.find((r) => r.id === id) : null;
  const d = ex ? JSON.parse(JSON.stringify(ex)) : { id: uid(), kind, t: '', cat: 'geral', loja: 'Ambas', pts: 5, time: '', imp: false, on: true, cal: false, days: [true, true, true, true, true, true, true], wday: 0, mday: '1' };
  openSheet(() => {
    const cats = allCats();
    return {
      html: `<div class="sheet-t">${ex ? 'Editar' : 'Nova'} tarefa ${KIND[d.kind].toLowerCase().slice(0, -1)}</div>
        <div class="field"><input data-in="t" value="${esc(d.t)}" placeholder="Nome da tarefa" maxlength="120"></div>
        ${d.kind === 'daily' ? `<div class="field"><span class="lbl">Dias</span>${chips(DOW_SHORT.map((x, i) => ({ v: String(i), label: x, on: d.days[i] })), 'day')}</div>` : ''}
        ${d.kind === 'weekly' ? `<div class="field"><span class="lbl">Dia da semana</span>${chips(DOW_SHORT.map((x, i) => ({ v: String(i), label: x, on: d.wday === i })), 'wday')}</div>` : ''}
        ${d.kind === 'monthly' ? `<div class="field"><label for="md">Quando</label><select id="md" data-ch="mday">${Array.from({ length: 28 }, (_, i) => String(i + 1)).concat(['last', 'lastfri']).map((m) => `<option value="${m}" ${d.mday === m ? 'selected' : ''}>${mdayLabel(m)}</option>`).join('')}</select></div>` : ''}
        <div class="field"><label for="tm">Horário limite</label><input id="tm" data-in="time" value="${esc(d.time)}" placeholder="Ex.: Até 10h"></div>
        <div class="field"><span class="lbl">Pontos</span>${chips(Array.from({ length: 10 }, (_, i) => ({ v: String(i + 1), label: String(i + 1), on: d.pts === i + 1 })), 'pts')}</div>
        <div class="field"><span class="lbl">Categoria</span>${chips(Object.entries(cats).map(([k, v]) => ({ v: k, label: v[0], color: v[1], on: d.cat === k })), 'cat')}</div>
        <div class="field"><span class="lbl">Loja</span>${chips(['Ambas', ...LOJAS].map((l) => ({ v: l, label: l, on: d.loja === l })), 'loja')}</div>
        <div class="item"><div class="main"><div class="ttl">Importante (entra nos Avisos do dia)</div></div>${sw(d.imp, 'imp', 'Importante')}</div>
        ${d.kind === 'monthly' ? `<div class="item"><div class="main"><div class="ttl">Marcar na Agenda</div></div>${sw(d.cal, 'cal', 'Marcar na Agenda')}</div>` : ''}
        <div class="actions">${ex ? '<button class="btn danger" data-a="del">Excluir</button>' : ''}<button class="btn primary" data-a="save">Salvar</button></div>`,
      on: {
        t: (v) => { d.t = v; }, time: (v) => { d.time = v; }, mday: (v) => { d.mday = v; },
        day: (x) => { d.days[Number(x.v)] = !d.days[Number(x.v)]; renderSheet(); },
        wday: (x) => { d.wday = Number(x.v); renderSheet(); },
        pts: (x) => { d.pts = Number(x.v); renderSheet(); },
        cat: (x) => { d.cat = x.v; renderSheet(); },
        loja: (x) => { d.loja = x.v; renderSheet(); },
        imp: () => { d.imp = !d.imp; renderSheet(); },
        cal: () => { d.cal = !d.cal; renderSheet(); },
        del: () => { if (!confirm('Excluir esta tarefa recorrente? O histórico de pontos continua.')) return; update((s2) => { s2.recurring = s2.recurring.filter((r) => r.id !== id); }); closeSheet(); },
        save: () => {
          if (!d.t.trim()) { toast('Escreva o nome'); return; }
          d.t = d.t.trim();
          update((s2) => { if (ex) Object.assign(s2.recurring.find((r) => r.id === id), d); else s2.recurring.push(d); });
          closeSheet(); toast('Salvo');
        }
      }
    };
  });
}
