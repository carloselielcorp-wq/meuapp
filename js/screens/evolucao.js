// Evolução (discreta): pontos, níveis, missões, árvore e emblemas.
import { get, update } from '../store.js';
import { header, icon, bar, chips, refresh, openSheet, closeSheet, toast } from '../ui.js';
import { levelInfo, CUM, xpTotal, stats, todayMissions, claimMission, openChest, chestStreak, chestCount, skillPoints, setLevelCheck, weekStats } from '../logic.js';
import { LEVELS, BRANCHES } from '../evo-data.js';
import { SERIES, TIERS, AREAS, seriesValue, seriesTier } from '../series.js';
import { badgeSVG, iconSVG } from '../badges-gen.js';
import { catOf } from '../ai.js';
import { today, br, esc, addDays, weekStart, DOW_SHORT } from '../util.js';

const ROM = ['I', 'II', 'III', 'IV'];
const fmt = (n) => Number(n).toLocaleString('pt-BR');
const ui = { open: null, filter: 'all', more: false };
const tabsNav = (cur) => `<nav class="seg evo-nav">${[['pontos', 'Pontos'], ['niveis', 'Níveis'], ['missoes', 'Missões'], ['arvore', 'Árvore'], ['emblemas', 'Emblemas']].map(([k, l]) => `<a class="${cur === k ? 'on' : ''}" href="#/${k}" ${cur === k ? 'aria-current="page"' : ''}>${l}</a>`).join('')}</nav>`;

// imagens próprias dos emblemas (emblemas/<serie>-<nivel>.png): testadas uma vez por sessão
const imgState = new Map();
function hasImg(name) {
  if (!imgState.has(name)) {
    imgState.set(name, false);
    const im = new Image();
    im.onload = () => { imgState.set(name, true); refresh(); };
    im.src = 'emblemas/' + name + '.png';
  }
  return imgState.get(name);
}
export function badge(sr, t, locked, size = 40) {
  const si = SERIES.indexOf(sr);
  const name = sr.id + '-' + (t + 1);
  if (hasImg(name)) return `<img src="emblemas/${name}.png" width="${size}" height="${size}" alt="" style="image-rendering:pixelated;${locked ? 'filter:grayscale(1) brightness(.55)' : ''}">`;
  return badgeSVG(sr.icon, si, t, locked, size);
}

export function render(view) {
  const s = get();
  const lv = levelInfo(LEVELS);
  let html = '';
  let on = {};

  if (view === 'pontos') {
    const log = s.log.slice().reverse();
    const week = s.log.filter((l) => l.date >= weekStart(today())).reduce((a, l) => a + l.pts, 0);
    const shown = ui.more ? log : log.slice(0, 60);
    const byDay = {};
    for (const l of shown) (byDay[l.date] = byDay[l.date] || []).push(l);
    html = `${tabsNav(view)}
      <section class="card"><div class="between"><div><div class="px small" style="color:#B4BACB">TOTAL</div><div style="font-size:28px;font-weight:700">${fmt(lv.xp)} <span class="small">pontos</span></div></div>
        <div style="text-align:right"><div class="small">esta semana</div><div style="font-weight:700;font-size:18px">+${fmt(week)}</div></div></div>
        <div class="tiny mt8">Os pontos nunca somem, mesmo depois que a tarefa sai da lista. Eles alimentam níveis e emblemas.</div></section>
      <section class="card">${Object.entries(byDay).map(([d, items]) => `<div class="lbl mt8">${d === today() ? 'Hoje' : br(d)}</div>${items.map((l) => `<div class="item"><span class="dot sm" style="background:${catOf(l.cat)[1]}"></span><div class="main"><div class="ttl">${esc(l.title)}</div></div><b style="color:#FFCA28;font-size:13px">+${l.pts}</b></div>`).join('')}`).join('') || '<div class="empty">Conclua tarefas para ganhar pontos.</div>'}
      ${!ui.more && log.length > 60 ? '<button class="btn block mt12" data-a="more">Ver tudo</button>' : ''}</section>`;
    on = { more: () => { ui.more = true; refresh(); } };
  }

  if (view === 'niveis') {
    const L = LEVELS[lv.lvl - 1];
    const checks = s.levelChecks[lv.lvl] || {};
    const nA = L.acts.filter((_, i) => checks['a' + i]).length, nV = L.vacts.filter((_, i) => checks['v' + i]).length;
    const openN = ui.open || lv.lvl;
    html = `${tabsNav(view)}
      <section class="card"><div class="row"><div class="tile" style="width:58px;height:58px;flex-direction:column"><span class="px" style="font-size:9px;color:#3B6B47">NÍVEL</span><b style="font-size:22px;color:#1B3A24">${lv.lvl}</b></div>
        <div class="grow"><div style="font-weight:700">${esc(lv.rank)}</div><div class="small">${esc(L.comp)} · <span style="color:#C4A8FF">${esc(L.virtue)}</span></div>
        <div class="mt8">${bar(lv.span ? (lv.inLevel / lv.span) * 100 : 100, '#FFCA28', 6)}</div><div class="tiny mt8">${lv.lvl === 20 ? 'Nível máximo' : `${fmt(lv.inLevel)} / ${fmt(lv.span)} XP`}</div></div></div>
        ${lv.lvl < 20 ? `<div class="small mt12" style="background:#262A3A;border-radius:10px;padding:10px 12px;line-height:1.45">Para o nível ${lv.lvl + 1}: ${lv.toNext ? `faltam <b style="color:#FFCA28">${fmt(lv.toNext)} XP</b>, ` : 'XP completo ✓, '}missões ${nA}/${L.acts.length} e virtude ${nV}/${L.vacts.length}. Tudo é obrigatório.</div>` : ''}
      </section>
      <section class="card">${LEVELS.map((l) => {
        const done = l.n < lv.lvl, cur = l.n === lv.lvl;
        const ck = s.levelChecks[l.n] || {};
        const head = `<button class="lvl-row" data-a="lv" data-n="${l.n}"><span class="lvl-n" style="background:${done ? '#DDEFE0' : cur ? '#FFCA28' : '#3A3F52'};color:${done ? '#1B3A24' : cur ? '#3A2600' : '#9AA0B2'}">${l.n}</span>
          <span class="grow"><span style="display:block;font-size:14px;font-weight:600">${esc(l.comp)}</span><span class="small">${['Supervisor Iniciante', 'Supervisor', 'Supervisor Sênior', 'Gestor de Operações', 'Mestre da Gestão'][Math.floor((l.n - 1) / 4)]} ${ROM[(l.n - 1) % 4]} · <span style="color:#C4A8FF">${esc(l.virtue)}</span></span></span>
          <span class="tiny">${done ? icon('check', 16) : fmt(CUM[l.n - 1]) + ' XP'}</span></button>`;
        if (openN !== l.n) return head;
        const can = cur;
        return head + `<div style="padding:0 0 12px 44px"><div class="small mb8" style="line-height:1.45">${esc(l.desc)}</div>
          <div class="px tiny" style="color:#FFCA28">MISSÕES DO NÍVEL</div>
          ${l.acts.map((a, i) => `<button class="check ${ck['a' + i] || done ? 'on' : ''}" ${can ? `data-a="ck" data-k="a${i}"` : 'disabled'}><span class="box">${ck['a' + i] || done ? icon('check', 14, 'stroke-width="3"') : ''}</span><span>${esc(a)}</span></button>`).join('')}
          <div class="px tiny mt8" style="color:#C4A8FF">VIRTUDE · ${esc(l.virtue.toUpperCase())}</div><div class="tiny mb8">${esc(l.vdesc)}</div>
          ${l.vacts.map((a, i) => `<button class="check ${ck['v' + i] || done ? 'on' : ''}" ${can ? `data-a="ck" data-k="v${i}"` : 'disabled'}><span class="box">${ck['v' + i] || done ? icon('check', 14, 'stroke-width="3"') : ''}</span><span>${esc(a)}</span></button>`).join('')}
          <div class="row mt8" style="background:#262A3A;border-radius:10px;padding:8px 10px;font-size:13px"><span class="px tiny" style="color:#FFCA28">RECOMPENSA</span><span>${esc(l.reward)}</span></div>
          ${l.n > lv.lvl ? '<div class="tiny mt8">Liberado quando você chegar neste nível.</div>' : ''}</div>`;
      }).join('')}</section>`;
    on = {
      lv: (d) => { ui.open = Number(d.n) === (ui.open || lv.lvl) ? -1 : Number(d.n); refresh(); },
      ck: (d) => {
        const c = (get().levelChecks[lv.lvl] || {})[d.k];
        setLevelCheck(lv.lvl, d.k, !c);
        const after = levelInfo(LEVELS);
        if (after.lvl > lv.lvl) { ui.open = null; toast('Subiu para o nível ' + after.lvl + '! Recompensa: ' + LEVELS[lv.lvl - 1].reward); }
      }
    };
  }

  if (view === 'missoes') {
    const ms = todayMissions();
    const allClaimed = ms.every((m) => m.claimed);
    const chest = s.missionsDone['chest|' + today()];
    const ws = weekStart(today());
    const streak = chestStreak();
    html = `${tabsNav(view)}
      <div class="small mb8">3 missões novas por dia. Complete, resgate o XP e abra o baú.</div>
      ${ms.map((m) => `<section class="card"><div class="row"><span class="tile" style="width:40px;height:40px;color:${m.color}">${icon(m.icon === 'bolt' ? 'spark' : m.icon === 'sun' ? 'spark' : m.icon === 'fire' ? 'spark' : m.icon === 'chat' ? 'chat' : m.icon === 'coin' ? 'trophy' : m.icon === 'wrench' ? 'wrench' : m.icon === 'receipt' ? 'doc' : m.icon === 'calendar' ? 'cal' : 'clip', 20)}</span>
        <div class="grow"><div class="tiny" style="color:${m.color}">${esc(m.tag)}</div><div style="font-size:14px;font-weight:600;margin-top:2px;${m.claimed ? 'text-decoration:line-through;color:#8A90A4' : ''}">${esc(m.t)}</div>
        <div class="row mt8"><span class="grow">${bar((m.prog / m.goal) * 100, m.done ? '#2DB36A' : '#FFCA28', 5)}</span><span class="tiny">${m.prog}/${m.goal}</span></div></div>
        ${m.claimed ? `<span class="green">${icon('check', 20)}</span>` : m.done ? `<button class="btn primary" data-a="claim" data-id="${m.id}" style="padding:8px 12px;min-height:36px">+${m.xp}</button>` : `<span class="tiny">+${m.xp} XP</span>`}</div></section>`).join('')}
      <section class="card"><div class="between"><div><div class="px" style="font-size:13px">BAÚ DO DIA</div><div class="small">${chest ? 'Aberto hoje · +50 XP' : allClaimed ? 'Pronto para abrir' : 'Resgate as 3 missões para abrir'}</div></div>
        ${chest ? `<span class="green">${icon('check', 22)}</span>` : `<button class="btn ${allClaimed ? 'primary' : ''}" data-a="chest" ${allClaimed ? '' : 'disabled style="opacity:.4"'}>Abrir · +50</button>`}</div>
        <div class="row mt12" style="justify-content:space-between">${Array.from({ length: 7 }, (_, i) => { const d = addDays(ws, i); const ok = s.missionsDone['chest|' + d]; return `<div style="text-align:center;flex:1"><div class="tiny">${DOW_SHORT[i]}</div><div class="tile" style="width:28px;height:28px;margin:4px auto 0;background:${ok ? '#DDEFE0' : d === today() ? '#4A4F66' : '#3A3F52'};color:#1B6E42">${ok ? icon('check', 14, 'stroke-width="3"') : ''}</div></div>`; }).join('')}</div>
        <div class="tiny mt12">Sequência: ${streak} dia${streak === 1 ? '' : 's'} · baús abertos: ${chestCount()} · a cada 7 baús você ganha 1 ponto de habilidade.</div></section>`;
    on = {
      claim: (d) => { const m = ms.find((x) => x.id === d.id); if (m) { claimMission(m); toast('+' + m.xp + ' XP'); } },
      chest: () => { openChest(); toast('Baú aberto: +50 XP'); }
    };
  }

  if (view === 'arvore') {
    const total = skillPoints(lv.lvl);
    const free = Math.max(0, total - s.skills.length);
    const has = (id) => s.skills.includes(id);
    const nodeState = (b, t) => { const id = b.id + t; if (has(id)) return 'on'; const prev = t === 0 || has(b.id + (t - 1)); return prev && lv.lvl >= b.sk[t][5] ? 'avail' : 'lock'; };
    html = `${tabsNav(view)}
      <section class="card"><div class="between"><div><div class="px" style="font-size:13px">PONTOS DE HABILIDADE</div><div class="small">1 por nível + 1 a cada 7 baús de missões</div></div><b style="font-size:26px;color:#FFCA28">${free}</b></div></section>
      <section class="card"><div class="tree">${BRANCHES.map((b) => `<div class="tiny" style="text-align:center;color:${b.color};font-weight:700">${esc(b.name)}</div>`).join('')}
        ${[0, 1, 2, 3].map((t) => BRANCHES.map((b) => { const st = nodeState(b, t); return `<button class="node" data-a="node" data-b="${b.id}" data-t="${t}" style="background:${st === 'on' ? '#DDEFE0' : st === 'avail' ? '#4A4F66' : '#2E3242'};color:${st === 'on' ? '#1B3A24' : '#9AA0B2'};${st === 'avail' ? 'outline:2px dashed ' + b.color : ''}" aria-label="${esc(b.sk[t][0])}: ${st === 'on' ? 'desbloqueada' : st === 'avail' ? 'disponível' : 'bloqueada'}">${iconSVG(b.map, b.pal, st !== 'on', 22)}<span>${esc(b.sk[t][1])}</span><span style="font-weight:700">${ROM[t]}</span></button>`; }).join('')).join('')}</div>
        <div class="tiny mt12">Habilidades liberadas: ${s.skills.length} de 20. Cada uma é um desafio prático para você aplicar nas lojas.</div></section>`;
    on = {
      node: (d) => {
        const b = BRANCHES.find((x) => x.id === d.b);
        const t = Number(d.t);
        const k = b.sk[t];
        const st = nodeState(b, t);
        openSheet(() => ({
          html: `<div class="row mb8">${iconSVG(b.map, b.pal, st !== 'on', 36)}<div><div class="sheet-t" style="margin:0">${esc(k[0])} ${ROM[t]}</div><div class="small" style="color:${b.color}">${esc(b.name)}</div></div></div>
            <div class="mb8" style="line-height:1.45">${esc(k[2])}</div>
            <div class="card" style="background:#2E333A"><div class="lbl">Desafio</div><div style="font-size:14px">${esc(k[3])}</div></div>
            <div class="small">Requer nível ${k[5]}${t ? ' e a habilidade anterior do ramo' : ''}.</div>
            <div class="actions"><button class="btn" data-a="close">Fechar</button>${st === 'avail' ? `<button class="btn primary" data-a="unlock" ${free ? '' : 'disabled style="opacity:.4"'}>Desbloquear · 1 ponto</button>` : ''}</div>`,
          on: {
            close: () => closeSheet(),
            unlock: () => { if (!free) return; update((s2) => { if (!s2.skills.includes(b.id + t)) s2.skills.push(b.id + t); }); closeSheet(); toast(k[0] + ' desbloqueada'); }
          }
        }));
      }
    };
  }

  if (view === 'emblemas') {
    const st = stats();
    const rows = SERIES.map((sr) => { const v = seriesValue(sr, st, s.manual); return { sr, v, tier: seriesTier(sr, v) }; });
    const earned = rows.reduce((a, r) => a + r.tier, 0);
    const shown = rows.filter((r) => ui.filter === 'all' || (ui.filter === 'won' ? r.tier > 0 : r.sr.area === ui.filter));
    const feat = s.featured.map((k) => rows.find((r) => r.sr.id === k)).filter((r) => r && r.tier);
    const filters = [{ v: 'all', label: 'Todos', on: ui.filter === 'all' }, { v: 'won', label: 'Conquistados', on: ui.filter === 'won' }].concat(Object.entries(AREAS).map(([k, a]) => ({ v: k, label: a[0].split(' ')[0], color: a[1], on: ui.filter === k })));
    html = `${tabsNav(view)}
      <section class="card"><div class="between"><div><div class="px" style="font-size:13px">EMBLEMAS</div><div class="small">${earned} de ${SERIES.length * 5} conquistados</div></div>
        <div class="row" style="gap:6px">${feat.length ? feat.map((r) => `<span class="tile" style="width:44px;height:44px">${badge(r.sr, r.tier - 1, false, 34)}</span>`).join('') : '<span class="tiny">Destaque até 3</span>'}</div></div></section>
      <div class="mb8" style="overflow-x:auto">${chips(filters, 'filter')}</div>
      <section class="card"><div class="badges">${shown.map((r) => { const t = Math.max(0, r.tier - 1); return `<button class="${r.tier ? '' : 'lock'}" data-a="badge" data-id="${r.sr.id}" aria-label="${esc(r.sr.name)}: ${r.tier ? TIERS[r.tier - 1] : 'não conquistado'}">${badge(r.sr, r.tier ? t : 0, !r.tier, 40)}${r.tier ? `<span style="position:absolute;bottom:3px;right:5px;font-size:9px;font-weight:700;color:#1B3A24">${r.tier}</span>` : ''}</button>`; }).join('')}</div>
        <div class="tiny mt12">Cada série tem 5 níveis: ${TIERS.join(', ')}. Toque para ver o que falta.</div></section>`;
    on = {
      filter: (d) => { ui.filter = d.v; refresh(); },
      badge: (d) => openBadge(d.id)
    };
  }

  return { html: `<div class="evo">${header('Evolução', 'Nível ' + lv.lvl + ' · ' + lv.rank)}${html}</div>`, on };
}

function openBadge(id) {
  const sr = SERIES.find((x) => x.id === id);
  openSheet(() => {
    const s = get();
    const v = seriesValue(sr, stats(), s.manual);
    const tier = seriesTier(sr, v);
    const isFeat = s.featured.includes(id);
    return {
      html: `<div class="sheet-t">${esc(sr.name)}</div><div class="small mb8" style="color:${AREAS[sr.area][1]}">${esc(AREAS[sr.area][0])} · você tem ${fmt(v)} ${esc(sr.unit)}</div>
        ${sr.tiers.map((tt, i) => { const got = i < tier; const pct = Math.min(100, (v / tt.goal) * 100); return `<div class="item"><span class="tile" style="width:48px;height:48px;background:${got ? '#DDEFE0' : '#3A3F52'}">${badge(sr, i, !got, 38)}</span>
          <div class="main"><div class="ttl"><b>${TIERS[i]}</b> · ${esc(tt.req)}</div>${got ? '<div class="meta green">Conquistado</div>' : `<div class="row mt8"><span class="grow">${bar(pct, '#FFCA28', 4)}</span><span class="tiny">${fmt(Math.min(v, tt.goal))}/${fmt(tt.goal)}</span></div>`}</div></div>`; }).join('')}
        ${sr.stat === 'manual' ? `<div class="card mt12" style="background:#2E333A"><div class="small mb8">Este o app não consegue medir sozinho. Registre aqui cada vez que fizer:</div><div class="row"><button class="btn" data-a="minus" aria-label="Tirar 1">−1</button><b class="grow" style="text-align:center;font-size:20px">${fmt(v)}</b><button class="btn primary" data-a="plus">+1 ${esc(sr.unit.replace(/s$/, ''))}</button></div></div>` : '<div class="tiny mt12">Contado automaticamente pelo que você registra no app.</div>'}
        <div class="actions"><button class="btn" data-a="close">Fechar</button>${tier ? `<button class="btn" data-a="feat">${isFeat ? 'Tirar destaque' : 'Destacar'}</button>` : ''}</div>`,
      on: {
        close: () => closeSheet(),
        plus: () => update((s2) => { s2.manual[id] = (s2.manual[id] || 0) + 1; }),
        minus: () => update((s2) => { s2.manual[id] = Math.max(0, (s2.manual[id] || 0) - 1); }),
        feat: () => update((s2) => { if (s2.featured.includes(id)) s2.featured = s2.featured.filter((k) => k !== id); else { s2.featured.push(id); s2.featured = s2.featured.slice(-3); } })
      }
    };
  });
}
export { weekStats, xpTotal };
