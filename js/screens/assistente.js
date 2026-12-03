// Assistente: entende pedidos simples e ajusta os dados do app.
// O que for mudança no próprio aplicativo vira "pedido de melhoria".
import { get, update, snapshot, restore, LOJAS } from '../store.js';
import { header, icon, toast, refresh } from '../ui.js';
import { allCats, nextColor, PRIO, classify, WD, parseDate, parseTime, stripWhen } from '../ai.js';
import { dayAlerts, weekStats, currentRecurring } from '../logic.js';
import { today, addDays, esc, norm, uid, monthKey, addMonths, MONTHS, weekStart, DOW_FULL, fmtNum, br } from '../util.js';
import { mdayLabel } from './tarefas.js';

// Desfazer: só a última ação, e só se nada mais mudou depois dela.
let lastUndo = null; // { id, before, after }
const core = (snap) => { const o = JSON.parse(snap); delete o.chat; delete o.requests; return JSON.stringify(o); };
const HELP = `Posso ajustar seus dados. Exemplos:
• criar tarefa pagar fornecedor amanhã às 15h
• prioridade de pagar fornecedor para urgente
• prazo de pagar fornecedor para 20/12
• criar categoria Delivery  ·  excluir categoria Delivery
• meta do CMV para 29
• auditoria parnamirim novembro 91
• mudar revisar escala para sexta
• mudar limpeza preventiva para dia 20
• desativar sincronizar inventários
• marcar reunião com gerentes dia 10/12 às 9h
• o que tenho hoje?
O que for mudança no aplicativo eu anoto como pedido de melhoria.`;

const PR = { urgente: 'urgente', alta: 'alta', media: 'media', baixa: 'baixa' };
function findTodo(q) {
  const s = get();
  const nq = norm(q).trim();
  if (!nq) return null;
  const open = s.todos.filter((t) => !t.done);
  let hit = open.find((t) => norm(t.title).includes(nq));
  if (hit) return hit;
  const words = nq.split(/\s+/).filter((w) => w.length > 3);
  let best = null, sc = 0;
  for (const t of open) { const n = words.filter((w) => norm(t.title).includes(w)).length; if (n > sc) { sc = n; best = t; } }
  return sc >= Math.max(1, Math.ceil(words.length / 2)) ? best : null;
}
function findRec(q) {
  const s = get();
  const words = norm(q).split(/\s+/).filter((w) => w.length > 3);
  let best = null, sc = 0;
  for (const r of s.recurring) { const n = words.filter((w) => norm(r.t).includes(w)).length; if (n > sc) { sc = n; best = r; } }
  return sc ? best : null;
}
const findInd = (t) => get().inds.find((i) => new RegExp('\\b' + norm(i.name) + '\\b').test(t));
const findLoja = (t) => (t.includes('parnamirim') ? 'Parnamirim' : t.includes('lagoa') ? 'Lagoa Mall' : '');

// Devolve { text, action } ; action = função que altera o estado
function interpret(raw) {
  const t = norm(raw).replace(/[?!.]+$/, '').trim();
  if (!t) return null;
  if (/^(ajuda|help|o que (voce|vc) faz|comandos)/.test(t)) return { text: HELP };

  if (/(o que tenho|resumo|como estou|minha semana)/.test(t)) {
    const a = dayAlerts();
    const ws = weekStats(weekStart(today()));
    const d = currentRecurring('daily').filter((o) => !o.done).length;
    const pend = get().todos.filter((x) => !x.done && x.home).length;
    return { text: `Semana em ${ws.pct}% (${ws.doneCount} de ${ws.plannedCount} previstas).\nHoje: ${d} diária${d === 1 ? '' : 's'} pendente${d === 1 ? '' : 's'} e ${pend} tarefa${pend === 1 ? '' : 's'} no To Do.` + (a.length ? '\nAtenção: ' + a.slice(0, 4).map((x) => x.title + ' (' + x.sub.toLowerCase() + ')').join('; ') + '.' : '') };
  }

  let m = t.match(/^(?:criar|crie|cria|nova|novo|adicionar|adicione) categoria (.+)$/);
  if (m) {
    const name = raw.trim().split(/\s+/).slice(2).join(' ').replace(/^categoria\s+/i, '');
    const key = 'u_' + norm(name).replace(/[^a-z0-9]+/g, '_');
    if (allCats()[key]) return { text: 'A categoria "' + name + '" já existe.' };
    return { text: 'Criei a categoria "' + name + '".', action: (s) => { s.cats[key] = [name, nextColor()]; s.removedCats = s.removedCats.filter((k) => k !== key); } };
  }
  m = t.match(/^(?:excluir|exclua|apagar|apague|remover|remova|deletar) (?:a )?categoria (.+)$/);
  if (m) {
    const e = Object.entries(allCats()).find(([, v]) => norm(v[0]) === m[1].trim()) || Object.entries(allCats()).find(([, v]) => norm(v[0]).includes(m[1].trim()));
    if (!e) return { text: 'Não achei a categoria "' + m[1] + '".' };
    if (e[0] === 'geral') return { text: 'A categoria Geral não pode ser excluída.' };
    return { text: 'Excluí a categoria "' + e[1][0] + '". As tarefas dela foram para Geral.', action: (s) => { delete s.cats[e[0]]; if (!s.removedCats.includes(e[0])) s.removedCats.push(e[0]); s.todos.forEach((x) => { if (x.cat === e[0]) x.cat = 'geral'; }); s.recurring.forEach((x) => { if (x.cat === e[0]) x.cat = 'geral'; }); } };
  }

  m = t.match(/meta (?:do |da |de )?(.+?) (?:para|pra|em|=|de) ?(\d+(?:[.,]\d+)?)/);
  if (m) {
    const ind = findInd(m[1]);
    if (ind) { const v = parseFloat(m[2].replace(',', '.')); return { text: `Meta de ${ind.name} agora é ${fmtNum(v)}${ind.unit}.`, action: (s) => { s.inds.find((i) => i.id === ind.id).meta = v; } }; }
  }

  m = t.match(/prioridade (?:de |da |do )?(.+?) (?:para|pra|como|=) (urgente|alta|media|baixa)/);
  if (m) {
    const td = findTodo(m[1]);
    if (!td) return { text: 'Não achei a tarefa "' + m[1] + '" entre as pendentes.' };
    return { text: `Prioridade de "${td.title}" agora é ${PRIO[PR[m[2]]].name.toLowerCase()}.`, action: (s) => { s.todos.find((x) => x.id === td.id).p = PR[m[2]]; } };
  }
  m = t.match(/prazo (?:de |da |do )?(.+?) (?:para|pra|=) (.+)/);
  if (m) {
    const td = findTodo(m[1]);
    const d = parseDate(m[2]);
    if (!td) return { text: 'Não achei a tarefa "' + m[1] + '" entre as pendentes.' };
    if (!d) return { text: 'Não entendi a data. Use, por exemplo, 20/12 ou amanhã.' };
    const tm = parseTime(m[2]);
    return { text: `Prazo de "${td.title}" agora é ${br(d)}${tm ? ' às ' + tm : ''}.`, action: (s) => { const x = s.todos.find((y) => y.id === td.id); x.date = d; if (tm) x.time = tm; } };
  }

  m = t.match(/^(?:desativar|desative|pausar|pause|ativar|ative|reativar) (.+)$/);
  if (m) {
    const r = findRec(m[1]);
    if (r) { const on = !/^(desativ|paus)/.test(t); return { text: `"${r.t}" ${on ? 'ativada' : 'desativada'}.`, action: (s) => { s.recurring.find((x) => x.id === r.id).on = on; } }; }
  }
  m = t.match(/^(?:mudar|mude|muda|passar|passe|trocar|troque|mover|mova) (.+?) para (.+)$/);
  if (m) {
    const r = findRec(m[1]);
    if (r) {
      const w = WD.findIndex((x) => m[2].startsWith(x));
      if (w >= 0 && r.kind === 'weekly') return { text: `"${r.t}" agora é toda ${DOW_FULL[w]}.`, action: (s) => { s.recurring.find((x) => x.id === r.id).wday = w; } };
      const md = /ultim[ao] sexta/.test(m[2]) ? 'lastfri' : /ultimo dia/.test(m[2]) ? 'last' : (m[2].match(/dia (\d{1,2})/) || [])[1];
      if (md && r.kind === 'monthly' && (md === 'last' || md === 'lastfri' || (Number(md) >= 1 && Number(md) <= 28))) return { text: `"${r.t}" agora é: ${mdayLabel(md).toLowerCase()}.`, action: (s) => { s.recurring.find((x) => x.id === r.id).mday = String(md); } };
      const tm = parseTime(m[2]);
      if (tm) return { text: `"${r.t}" agora vai até ${tm}.`, action: (s) => { s.recurring.find((x) => x.id === r.id).time = 'Até ' + tm.replace(':00', 'h').replace(':', 'h'); } };
    }
  }

  // valor de indicador: "auditoria parnamirim novembro 91"
  const ind = findInd(t);
  const loja = findLoja(t);
  const num = t.match(/(\d+(?:[.,]\d+)?)\s*%?\s*$/);
  if (ind && loja && num && !/meta/.test(t)) {
    const mi = MONTHS.findIndex((x) => t.includes(norm(x)));
    let mk = monthKey(today());
    if (mi >= 0) { mk = mk.slice(0, 4) + '-' + String(mi + 1).padStart(2, '0'); if (mk > monthKey(today())) mk = addMonths(mk, -12); }
    const v = parseFloat(num[1].replace(',', '.'));
    return { text: `${ind.name} de ${loja} em ${MONTHS[Number(mk.slice(5)) - 1].toLowerCase()}: ${fmtNum(v)}${ind.unit}.`, action: (s) => { const i = s.inds.find((x) => x.id === ind.id); i.v[loja] = i.v[loja] || {}; i.v[loja][mk] = v; } };
  }

  m = raw.match(/^\s*(?:marcar|marque|agendar|agende)\s+(.+)$/i);
  if (m && (parseDate(norm(m[1])) || parseTime(norm(m[1])))) {
    const n = norm(m[1]);
    const d = parseDate(n) || today();
    const tm = parseTime(n);
    const title = stripWhen(m[1]).replace(/\s+(para|no|na|em)$/i, '');
    const type = /reuni|call|conecta/.test(n) ? 'reuniao' : /visita/.test(n) ? 'visita' : /evento|festa/.test(n) ? 'evento' : 'compromisso';
    return { text: `Marquei na agenda: ${title}, ${br(d)}${tm ? ' às ' + tm : ''}.`, action: (s) => { s.agenda.push({ id: uid(), title: title.charAt(0).toUpperCase() + title.slice(1), date: d, time: tm, type, loja: findLoja(n), notes: '', createdAt: today() }); } };
  }

  m = raw.match(/^\s*(?:criar|crie|cria|nova|adicionar|adicione|anotar|anote|lembrar de|me lembre de)\s+(?:uma\s+)?(?:tarefa\s*:?\s*)?(.+)$/i);
  if (m && !/categoria/i.test(m[1]) && !/(aplicativo|app|tela|botao|botão|campo|menu|cor )/i.test(m[1])) {
    const n = norm(m[1]);
    const d = parseDate(n);
    const tm = parseTime(n);
    const title = stripWhen(m[1]);
    const c = classify(title);
    return { text: `Tarefa criada: "${title}"${d ? ', prazo ' + br(d) : ''}${tm ? ' às ' + tm : ''}. Categoria: ${(allCats()[c.cat] || [c.newCat ? c.newCat[1] : 'Geral'])[0]}.`, action: (s) => {
      if (c.newCat && !s.cats[c.newCat[0]]) s.cats[c.newCat[0]] = [c.newCat[1], nextColor(), 'ia'];
      s.todos.push({ id: uid(), title: title.charAt(0).toUpperCase() + title.slice(1), cat: c.cat, loja: c.loja, p: null, urgent: c.urgent, auto: true, date: d, time: tm, done: false, doneAt: '', home: true, createdAt: today() });
    } };
  }

  return { text: 'Isso eu não consigo mudar sozinho. Anotei como pedido de melhoria (Configurações › App). Quando quiser, copie a lista e traga para o Claude.', request: raw.trim() };
}

let draft = '';
export function render() {
  const s = get();
  const msgs = s.chat.length ? s.chat : [{ id: 'hello', role: 'ai', text: 'Oi! Eu ajusto categorias, prazos, prioridades, metas, indicadores e tarefas recorrentes. Escreva "ajuda" para ver exemplos.' }];
  return {
    html: `${header('Assistente IA', 'Ajusta seus dados · pedidos viram melhorias')}
      <div class="chat" id="chat">${msgs.map((m) => `<div class="msg ${m.role === 'me' ? 'me' : 'ai'}">${esc(m.text)}${m.action && lastUndo && lastUndo.id === m.id ? `<button class="undo" data-a="undo" data-id="${m.id}">Desfazer</button>` : ''}</div>`).join('')}</div>
      <div class="composer"><input id="ask" data-in="draft" data-enter="send" value="${esc(draft)}" placeholder="Peça um ajuste…" autocomplete="off" aria-label="Mensagem"><button data-a="send" aria-label="Enviar">${icon('send', 20)}</button></div>`,
    after: () => { window.scrollTo(0, document.body.scrollHeight); },
    on: {
      draft: (v) => { draft = v; },
      send: () => {
        const txt = (document.getElementById('ask')?.value || draft).trim();
        if (!txt) return;
        draft = '';
        const r = interpret(txt) || { text: HELP };
        const snap = r.action ? snapshot() : null;
        const id = uid();
        update((s2) => {
          if (r.action) r.action(s2);
          if (r.request) s2.requests.push({ text: r.request, date: today() });
          s2.chat.push({ id: uid(), role: 'me', text: txt }, { id, role: 'ai', text: r.text, action: !!r.action });
          s2.chat = s2.chat.slice(-60);
        });
        lastUndo = snap ? { id, before: snap, after: core(snapshot()) } : lastUndo;
        setTimeout(() => { window.scrollTo(0, document.body.scrollHeight); document.getElementById('ask')?.focus(); }, 30);
      },
      undo: (d) => {
        if (!lastUndo || lastUndo.id !== d.id) return;
        const { chat, requests } = get();
        if (core(snapshot()) !== lastUndo.after) { lastUndo = null; toast('Não dá para desfazer: houve outras mudanças depois.'); refresh(); return; }
        restore(lastUndo.before);
        lastUndo = null;
        update((s2) => { s2.requests = requests; s2.chat = chat.concat([{ id: uid(), role: 'ai', text: 'Desfeito.' }]).slice(-60); });
        toast('Desfeito');
      }
    }
  };
}
export { LOJAS };
