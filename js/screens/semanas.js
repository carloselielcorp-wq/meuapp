import { header, bar, refresh, pctColor } from '../ui.js';
import { weekStats } from '../logic.js';
import { catOf } from '../ai.js';
import { today, weekStart, addDays, br, esc } from '../util.js';

const ui = { sel: null };

export function render() {
  const cur = weekStart(today());
  ui.sel = ui.sel || cur;
  const weeks = Array.from({ length: 7 }, (_, i) => addDays(cur, (i - 6) * 7));
  const stats = weeks.map((w) => ({ w, ...weekStats(w) }));
  const sel = stats.find((x) => x.w === ui.sel) || stats[6];
  const done = sel.doneList.filter((l) => l.src !== 'mission');
  const groups = {};
  for (const l of done) (groups[l.cat] = groups[l.cat] || []).push(l);
  const cats = Object.entries(sel.byCat).sort((a, b) => b[1].tot - a[1].tot);

  return {
    html: `${header('Progresso semanal', 'Toque numa semana para ver os detalhes')}
      <section class="card">
        <div class="wbars">${stats.map((x) => `<button class="${x.w === sel.w ? 'sel' : ''}" data-a="sel" data-w="${x.w}" aria-label="Semana de ${br(x.w)}: ${x.pct}%">
          <span>${x.plannedCount ? x.pct + '%' : '—'}</span><i style="height:${Math.max(4, x.pct * 0.8)}%;background:${x.w === sel.w && x.plannedCount ? pctColor(x.pct) : x.plannedCount ? '#4A505A' : '#33373E'}"></i><span>${x.w === cur ? 'Atual' : br(x.w)}</span></button>`).join('')}</div>
      </section>
      <section class="card">
        <div class="between"><div><div class="t" style="font-weight:700">${sel.w === cur ? 'Esta semana' : 'Semana de ' + br(sel.w)}</div><div class="small">${br(sel.w)} a ${br(addDays(sel.w, 6))} · ${sel.doneCount} de ${sel.plannedCount} previstas</div></div><b style="font-size:24px;color:${pctColor(sel.pct)}">${sel.pct}%</b></div>
        <div class="mt8">${bar(sel.pct, pctColor(sel.pct), 6)}</div>
        <div class="tiny mt8">Contam as tarefas com prazo até domingo. As sem prazo ou com prazo em outra semana entram como bônus.</div>
      </section>
      ${cats.length ? `<section class="card"><div class="card-h"><span class="t">Por tema</span></div>
        ${cats.map(([k, v]) => `<div class="mb8"><div class="between small"><span class="row" style="gap:6px"><span class="dot sm" style="background:${catOf(k)[1]}"></span>${esc(catOf(k)[0])}</span><span>${v.done}/${v.tot}</span></div><div class="mt8">${bar((v.done / v.tot) * 100, catOf(k)[1], 4)}</div></div>`).join('')}</section>` : ''}
      <section class="card"><div class="card-h"><span class="t">O que você fez e resolveu</span><span class="small">${done.length}</span></div>
        ${Object.entries(groups).map(([k, items]) => `<div class="lbl mt8" style="color:${catOf(k)[1]}">${esc(catOf(k)[0])}</div>${items.map((l) => `<div class="item"><div class="main"><div class="ttl">${esc(l.title)}</div><div class="meta">${br(l.date)}${l.time ? ' · ' + l.time : ''}</div></div></div>`).join('')}`).join('') || '<div class="empty">Nada registrado nesta semana.</div>'}
      </section>`,
    on: { sel: (d) => { ui.sel = d.w; refresh(); } }
  };
}
