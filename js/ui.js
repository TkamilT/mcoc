(() => {
'use strict';
const K = KODEKS, S = K.store, app = document.getElementById('app'), tip = document.getElementById('tip');
const CLS = {
  Mutant: { k: 'mut', beats: 'Skill' }, Skill: { k: 'ski', beats: 'Science' }, Science: { k: 'sci', beats: 'Mystic' },
  Mystic: { k: 'mys', beats: 'Cosmic' }, Cosmic: { k: 'cos', beats: 'Tech' }, Tech: { k: 'tec', beats: 'Mutant' }, '?': { k: 'unk', beats: '' }
};
const BASIS = { o: ['oficjalny opis', 'Wynika z oficjalnego opisu postaci'], s: ['gracze', 'Pochodzi z poradników i forum graczy'], w: ['wniosek', 'Wniosek z działania umiejętności, sprawdź w grze'] };
const QST = { complete: ['ok', 'Kompletny'], partial: ['part', 'Częściowy'], unverified: ['unv', 'Niepotwierdzony'], own: ['own', 'Twój quest'] };
const all = [...K.champs.values()].sort((a, b) => a.name.localeCompare(b.name));
const esc = s => String(s ?? '').replace(/[&<>"']/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]));
const fold = s => s.toLowerCase().normalize('NFD').replace(/[\u0300-\u036f]/g, '').replace(/ł/g, 'l').replace(/[’'.\-]/g, '');
const isOwned = c => !!(c && S.s.owned[c.id]);
const beatenBy = cls => Object.keys(CLS).find(k => CLS[k].beats === cls);
const status = c => c.full ? (c.full.who ? 'complete' : 'basic') : c.cls === '?' ? 'unverified' : 'partial';
const STAT = { complete: ['ok', 'Pełny opis'], basic: ['part', 'Opis podstawowy'], partial: ['part', 'Skrót'], unverified: ['unv', 'Niepotwierdzona'] };

let toastT; const toast = m => { const t = document.getElementById('toast'); t.textContent = m; t.classList.add('on'); clearTimeout(toastT); toastT = setTimeout(() => t.classList.remove('on'), 2600); };
const save = m => { if (S.save()) { if (m) toast(m); return true; } toast('Brak miejsca w pamięci przeglądarki. Usuń część obrazków w sekcji Dane.'); return false; };

// ---------- efekty z dymkiem ----------
const effNames = K.effects.values().map(e => e.name).sort((a, b) => b.length - a.length);
const effRe = new RegExp('(?<!Nick )(?<![\\p{L}\\d#-])(' + effNames.map(n => n.replace(/[.*+?^${}()|[\]\\]/g, '\\$&')).join('|') + ')(?![\\p{L}\\d])', 'gu');
const eff = (n, label) => `<button type="button" class="eff" data-eff="${esc(n)}">${esc(label || n)}</button>`;
const rich = t => { let out = '', last = 0; for (const m of String(t ?? '').matchAll(effRe)) { out += esc(t.slice(last, m.index)) + eff(m[1]); last = m.index + m[0].length; } return out + esc(String(t ?? '').slice(last)); };
let tipFor = null;
function showTip(el) {
  const e = K.effects.get(el.dataset.eff); if (!e) return;
  tipFor = el;
  tip.innerHTML = `<b>${esc(e.name)}</b> <i>${esc(e.pl)}</i><p>${esc(e.what)}</p><p><strong>Jak kontrować:</strong> ${esc(e.counter)}</p>${e.sure === 'w' ? '<small>Opis z wiedzy ogólnej, do sprawdzenia w grze.</small>' : ''}`;
  tip.hidden = false; el.setAttribute('aria-describedby', 'tip');
  const r = el.getBoundingClientRect(), w = tip.offsetWidth, h = tip.offsetHeight;
  tip.style.left = Math.max(8, Math.min(r.left, innerWidth - w - 8)) + 'px';
  tip.style.top = (r.bottom + h + 10 < innerHeight || r.top < h + 10 ? r.bottom + 6 : r.top - h - 6) + 'px';
}
const hideTip = () => { if (tipFor) tipFor.removeAttribute('aria-describedby'); tipFor = null; tip.hidden = true; };
document.addEventListener('mouseover', e => { const b = e.target.closest('.eff'); if (b) showTip(b); else if (!e.target.closest('#tip')) hideTip(); });
document.addEventListener('focusin', e => { const b = e.target.closest('.eff'); if (b) showTip(b); else hideTip(); });
document.addEventListener('keydown', e => { if (e.key === 'Escape') hideTip(); });
addEventListener('scroll', hideTip, { passive: true });

// ---------- wspólne kawałki ----------
const initials = n => n.replace(/\(.*?\)/g, '').replace(/^The /, '').split(/[\s-]+/).filter(Boolean).map(w => w[0]).join('').slice(0, 2).toUpperCase();
const face = (c, big) => `<span class="face ${CLS[c?.cls || '?'].k} ${big ? 'big' : ''}">${c && S.s.images[c.id] ? `<img alt="" src="${esc(S.s.images[c.id])}">` : esc(c ? initials(c.name) : '?')}</span>`;
const clsTag = c => `<span class="cls ${CLS[c.cls].k}">${c.cls === '?' ? 'Klasa nieznana' : c.cls}</span>`;
const pill = ([k, t]) => `<span class="pill ${k}">${t}</span>`;
const chLink = (n, extra = '') => { const c = K.find(n); return c ? `<a class="ch ${isOwned(c) ? 'have' : ''}" href="#/postac/${c.id}">${face(c)}<span>${esc(c.name)}${isOwned(c) ? '<em>masz</em>' : ''}${extra}</span></a>` : `<span class="ch none"><span>${esc(n)}${extra}</span></span>`; };
const list = a => `<ul>${a.map(x => `<li>${rich(x)}</li>`).join('')}</ul>`;
const srcList = a => `<ul class="src">${a.map(u => `<li><a href="${esc(u)}" target="_blank" rel="noopener noreferrer">${esc(u.replace(/^https?:\/\/(www\.)?/, '').replace(/\/$/, ''))}</a></li>`).join('')}</ul>`;
const spotUrl = c => c.spot ? `https://playcontestofchampions.com/news/champion-spotlight-${c.spot}/` : '';

// ---------- postaci ----------
const LEVEL = { 1: ['ok', 'stała'], 2: ['part', 'warunkowa'], 3: ['weak', 'mocny opór'] };
const QUICK = ['Bleed', 'Poison', 'Incinerate', 'Shock', 'Coldsnap', 'Frostbite', 'Armor Break', 'Nullify', 'Stagger', 'Power Drain', 'Heal Block', 'Reverse Controls', 'Stun'];
const emptyF = () => ({ q: '', cls: '', st: '', own: '', sort: 'az', eff: [], imm: [], tag: [], effAny: false, immAny: false, tagAny: false, cond: true, res: false });
const F = emptyF();
const uniq = a => [...new Set(a)].sort((x, y) => x.localeCompare(y));
const effOf = c => c.facts ? [...new Set([...c.facts.main, ...c.facts.other, ...c.facts.traits, ...(c.full?.effects || [])])] : [];
const immHit = (c, e) => c.facts?.imm.find(x => x.e === e && (x.level === 1 || (x.level === 2 && F.cond) || (x.level === 3 && F.res)));
const optTrait = uniq(all.flatMap(c => c.facts?.traits || [])), optEff = uniq(all.flatMap(effOf)).filter(e => !optTrait.includes(e));
const optImm = uniq(all.flatMap(c => (c.facts?.imm || []).map(x => x.e))), optTag = [...K.tags.keys()].sort();
const hay = new Map(all.map(c => [c.id, fold([c.name, c.cls, c.tags.join(' '), effOf(c).map(e => e + ' ' + (K.effects.get(e)?.pl || '')).join(' '), c.full ? c.full.summary + ' ' + c.full.uses.join(' ') : ''].join(' '))]));
const group = (want, any, has) => !want.length || (any ? want.some(has) : want.every(has));

function filtered() {
  const q = fold(F.q.trim()).split(/\s+/).filter(Boolean);
  return all.filter(c => (!F.cls || c.cls === F.cls) && (!F.st || status(c) === F.st) && (!F.own || (F.own === 'yes') === isOwned(c)) &&
    group(F.tag, F.tagAny, t => c.tags.includes(t)) && group(F.eff, F.effAny, e => effOf(c).includes(e)) && group(F.imm, F.immAny, e => immHit(c, e)) &&
    q.every(w => hay.get(c.id).includes(w)))
    .sort((a, b) => F.sort === 'new' ? b.year - a.year || a.name.localeCompare(b.name) : F.sort === 'full' ? !!b.full - !!a.full || a.name.localeCompare(b.name) : a.name.localeCompare(b.name));
}
const immChip = x => `<span class="imm ${LEVEL[x.level][0]}">${rich(x.e)}${x.level > 1 ? ` <small>${LEVEL[x.level][1]}</small>` : ''}</span>`;
// Przy filtrze odporności karta pokazuje, skąd wynika trafienie.
const why = c => { const h = F.imm.map(e => immHit(c, e)).filter(x => x && (x.level > 1 || x.note)); return h.length ? `<p class="why">${h.map(x => `<b>${esc(x.e)}</b>: ${esc(x.note || LEVEL[x.level][1])}`).join('<br>')}</p>` : ''; };
const card = c => `<article class="card"><a href="#/postac/${c.id}">${face(c)}<span class="nm">${esc(c.name)}</span><span class="meta">${clsTag(c)}${pill(STAT[status(c)])}</span></a>${why(c)}
  <button type="button" class="own ${isOwned(c) ? 'on' : ''}" data-own="${c.id}" aria-pressed="${isOwned(c)}" aria-label="${esc(c.name)}: ${isOwned(c) ? 'usuń z posiadanych' : 'dodaj do posiadanych'}">${isOwned(c) ? 'Mam' : 'Dodaj'}</button></article>`;
const sel = (id, label, opts, val) => `<label class="fld"><span>${label}</span><select id="${id}">${opts.map(([v, t]) => `<option value="${esc(v)}" ${v === val ? 'selected' : ''}>${esc(t)}</option>`).join('')}</select></label>`;

function drawGrid() {
  const r = filtered();
  document.getElementById('grid').innerHTML = r.map(card).join('') || '<p class="empty">Nic nie pasuje do filtrów. Usuń jeden z nich.</p>';
  document.getElementById('cnt').textContent = `Wyniki: ${r.length}`;
  const names = { imm: 'Odporności', eff: 'Zdolności', tag: 'Tagi' };
  document.getElementById('act').innerHTML = Object.keys(names).filter(k => F[k].length).map(k => `<span class="grp"><b>${names[k]}:</b> ${F[k].map(v => `<button type="button" class="chip" data-rm="${k}" data-v="${esc(v)}" aria-label="Usuń filtr ${esc(v)}">${k === 'tag' ? '#' : ''}${esc(v)} ×</button>`).join(' ')}${F[k].length > 1 ? `<button type="button" class="sw" data-any="${k}">Wymagaj: ${F[k + 'Any'] ? 'dowolna z nich' : 'wszystkie naraz'}</button>` : ''}</span>`).join('');
  document.querySelectorAll('[data-quick]').forEach(b => { const on = F.imm.includes(b.dataset.quick); b.classList.toggle('on', on); b.setAttribute('aria-pressed', on); });
  document.getElementById('note').hidden = !(F.eff.length || F.imm.length);
}
function pageChamps() {
  const ready = all.filter(c => status(c) === 'complete').length;
  app.innerHTML = `<h1>Postaci</h1><p class="prog"><progress max="${all.length}" value="${ready}"></progress> Pełne opisy: <b>${ready} z ${all.length}</b></p>
  <section class="filters" aria-label="Filtry">
    <label class="fld wide"><span>Szukaj</span><input id="q" type="search" placeholder="Nazwa, zdolność lub zastosowanie" value="${esc(F.q)}"></label>
    ${sel('fcls', 'Klasa', [['', 'Wszystkie'], ...Object.keys(CLS).filter(k => k !== '?').map(k => [k, k])], F.cls)}
    ${sel('fimm', 'Dodaj odporność', [['', 'Wybierz'], ...optImm.map(e => [e, e])], '')}
    <label class="fld"><span>Dodaj zdolność</span><select id="feff"><option value="">Wybierz</option><optgroup label="Cechy w walce">${optTrait.map(e => `<option>${esc(e)}</option>`).join('')}</optgroup><optgroup label="Efekty">${optEff.map(e => `<option>${esc(e)}</option>`).join('')}</optgroup></select></label>
    ${sel('ftag', 'Dodaj tag', [['', 'Wybierz'], ...optTag.map(t => [t, `#${t} (${K.tags.get(t).length})`])], '')}
    ${sel('fown', 'Posiadane', [['', 'Wszystkie'], ['yes', 'Mam'], ['no', 'Nie mam']], F.own)}
    ${sel('fst', 'Opis', [['', 'Dowolny'], ['complete', 'Pełny opis'], ['basic', 'Opis podstawowy'], ['partial', 'Skrót']], F.st)}
    ${sel('fsort', 'Kolejność', [['az', 'Alfabetycznie'], ['full', 'Pełne opisy najpierw'], ['new', 'Najnowsze']], F.sort)}
  </section>
  <section class="quick" aria-label="Szybki wybór odporności"><b>Odporny na:</b> ${QUICK.map(e => `<button type="button" class="chip" data-quick="${esc(e)}">${esc(e)}</button>`).join(' ')}
    <label class="chk"><input type="checkbox" id="fcond" ${F.cond ? 'checked' : ''}> Licz warunkowe</label><label class="chk"><input type="checkbox" id="fres" ${F.res ? 'checked' : ''}> Licz opór od 90%</label></section>
  <div class="bar"><b id="cnt" aria-live="polite"></b><span id="act"></span><button type="button" class="link" id="clr">Wyczyść filtry</button></div>
  <p id="note" class="hint" hidden>Postać spoza wyników nie ma tej odporności lub zdolności w sprawdzonym opisie. Liczą się własne zdolności postaci, bez synergii. Listy zebrano automatycznie, a ${all.filter(c => c.facts?.short).length} najnowszych postaci ma na nich tylko główne zdolności.</p>
  <div id="grid" class="grid"></div>`;
  const on = (id, k) => document.getElementById(id).addEventListener('change', e => { F[k] = e.target.type === 'checkbox' ? e.target.checked : e.target.value; drawGrid(); });
  const flip = (k, v) => { F[k] = F[k].includes(v) ? F[k].filter(x => x !== v) : [...F[k], v]; drawGrid(); };
  document.getElementById('q').addEventListener('input', e => { F.q = e.target.value; drawGrid(); });
  on('fcls', 'cls'); on('fown', 'own'); on('fst', 'st'); on('fsort', 'sort'); on('fcond', 'cond'); on('fres', 'res');
  for (const k of ['eff', 'imm', 'tag']) document.getElementById('f' + k).addEventListener('change', e => { const v = e.target.value; e.target.value = ''; if (v && !F[k].includes(v)) flip(k, v); });
  app.querySelector('.quick').addEventListener('click', e => { const b = e.target.closest('[data-quick]'); if (b) flip('imm', b.dataset.quick); });
  document.getElementById('act').addEventListener('click', e => {
    const b = e.target.closest('button'); if (!b) return;
    if (b.dataset.any) { F[b.dataset.any + 'Any'] = !F[b.dataset.any + 'Any']; drawGrid(); } else flip(b.dataset.rm, b.dataset.v);
  });
  document.getElementById('clr').addEventListener('click', () => { Object.assign(F, emptyF()); pageChamps(); });
  drawGrid();
}

const matchup = a => `<ul class="mu">${a.map(x => { const c = K.find(x.w); return `<li>${c ? chLink(x.w) : `<b>${rich(x.w)}</b>`}<span>${rich(x.y)}</span><small title="${BASIS[x.b][1]}">${BASIS[x.b][0]}</small></li>`; }).join('')}</ul>`;
function ownedForm(c) {
  const o = S.s.owned[c.id];
  const opt = (a, v) => a.map(x => `<option ${String(x) === String(v) ? 'selected' : ''}>${x}</option>`).join('');
  return `<button type="button" class="btn ${o ? 'on' : ''}" data-own="${c.id}" aria-pressed="${!!o}">${o ? 'Mam tę postać' : 'Dodaj do posiadanych'}</button>
  ${o ? `<div class="mini"><label>Gwiazdki <select data-of="stars">${opt([1, 2, 3, 4, 5, 6, 7], o.stars)}</select></label><label>Ranga <select data-of="rank">${opt([1, 2, 3, 4, 5, 6], o.rank)}</select></label><label>Sygnatura <input data-of="sig" type="number" min="0" max="200" value="${esc(o.sig)}"></label></div>` : ''}`;
}
function statBox(c) {
  if (!c.stats) return '';
  const n = x => x == null ? '' : x.toLocaleString('pl-PL');
  return `<section class="box"><h2>Statystyki</h2><table><thead><tr><th>Rzadkość</th><th>Zdrowie</th><th>Atak</th><th>Siła</th></tr></thead><tbody>${Object.entries(c.stats).filter(([k]) => +k > 2).reverse().map(([k, v]) => `<tr><td>${k}★</td><td>${n(v[0])}</td><td>${n(v[1])}</td><td>${n(v[3] ?? v[2])}${v[3] ? '' : '*'}</td></tr>`).join('')}</tbody></table><p class="hint">Najwyższa ranga podana w źródle, bez mistrzostw i synergii. Siła obejmuje maksymalną sygnaturę, a z gwiazdką jest bez niej.</p></section>`;
}
function factBox(c) {
  const x = c.facts; if (!x) return '';
  const line = a => `<p class="effs">${a.map(e => K.effects.has(e) ? eff(e) : `<span>${esc(e)}</span>`).join(' ')}</p>`;
  return `<section class="box"><h2>Odporności</h2>${x.imm.length ? `<ul class="immu">${x.imm.map(i => `<li>${immChip(i)}${i.note ? `<span>${esc(i.note)}</span>` : ''}</li>`).join('')}</ul>` : '<p>Sprawdzony opis nie wymienia żadnej.</p>'}${c.full?.resist.length ? `<h3>Opory</h3>${list(c.full.resist)}` : ''}</section>
    <section class="box"><h2>Zdolności</h2>${x.main.length ? `<h3>Główne</h3>${line(x.main)}` : ''}${x.other.length ? `<h3>Pozostałe</h3>${line(x.other)}` : ''}${x.traits.length ? `<h3>Cechy w walce</h3>${line(x.traits)}` : ''}<p class="hint">${x.short ? 'Tylko główne zdolności z oficjalnego opisu.' : 'Lista zebrana automatycznie z opisu zdolności. Cechy w walce często mają warunek, więc sprawdź go na karcie w grze.'}</p></section>`;
}
function pageChamp(id) {
  const c = K.champs.get(id); if (!c) return pageMissing();
  const f = c.full, adv = CLS[c.cls].beats, weak = beatenBy(c.cls), src = [spotUrl(c), c.facts?.wiki && 'https://marvel-contestofchampions.fandom.com/wiki/' + encodeURIComponent(c.facts.wiki.replace(/ /g, '_'))].filter(Boolean);
  const inQuests = K.quests.flatMap(q => q.paths.flatMap(p => p.fights.filter(x => x[1].some(n => K.slug(n) === id)).map(x => [q, x[0]])));
  const byQ = new Map(); inQuests.forEach(([q, d]) => byQ.set(q, new Set([...(byQ.get(q) || []), d])));
  app.innerHTML = `<a class="back" href="#/postaci">Wróć do listy</a>
  <section class="hero ${CLS[c.cls].k}">
    ${face(c, true)}
    <div><h1>${esc(c.name)}</h1><p class="meta">${clsTag(c)}${pill(STAT[status(c)])}<span>${f?.released || c.released ? 'Premiera: ' + esc(f?.released || c.released) : 'Rok wg listy graczy: ' + c.year}</span></p>
    ${f ? `<p class="lead">${rich(f.summary)}</p>` : ''}
    <div class="acts">${ownedForm(c)}<label class="btn ghost">Ustaw własny obrazek<input id="img" type="file" accept="image/*" hidden></label>${S.s.images[id] ? '<button type="button" class="link" id="imgdel">Usuń obrazek</button>' : ''}</div></div>
  </section>
  ${f?.who || c.stats ? `<div class="cols"><div>${f?.who ? `<section class="box"><h2>Kim jest</h2><p>${rich(f.who)}</p></section>` : ''}
    ${f?.pros.length ? `<section class="box two"><div><h2>Mocne strony</h2>${list(f.pros)}</div><div><h2>Słabe strony</h2>${list(f.cons)}</div></section>` : ''}</div><div>${statBox(c)}</div></div>` : ''}
  ${f ? `
  <div class="cols"><div>
    <section class="box"><h2>Rotacja krok po kroku</h2><ol class="rot">${f.rot.map(x => `<li>${rich(x)}</li>`).join('')}</ol><p class="hint">Rotacja ułożona na podstawie opisu umiejętności. Dopasuj ją do przeciwnika i nodów.</p></section>
    <section class="box"><h2>Jak działa</h2>${f.how.map(h => `<h3>${rich(h.t)}</h3>${list(h.b)}`).join('')}</section>
    <section class="box"><h2>Ataki specjalne</h2><dl class="sp">${f.sp.map((s, i) => `<dt>SP${i + 1}</dt><dd>${rich(s)}</dd>`).join('')}<dt>Sygnatura</dt><dd>${rich(f.sig)}</dd></dl></section>
  </div><div>
    <section class="box"><h2>Do czego się nadaje</h2>${list(f.uses)}</section>
    <section class="box"><h2>Kogo kontruje</h2>${matchup(f.good)}</section>
    <section class="box"><h2>Co i kto kontruje tę postać</h2>${matchup(f.bad)}</section>
    ${f.syn.length ? `<section class="box"><h2>Najważniejsze synergie</h2><ul class="mu syn">${f.syn.map(([w, y]) => `<li><span class="chs">${w.split(', ').map(n => K.find(n) ? chLink(n) : `<b>${esc(n)}</b>`).join(' ')}</span><span>${rich(y)}</span></li>`).join('')}</ul></section>` : ''}
    ${f.tips.length ? `<section class="box"><h2>Warto wiedzieć</h2>${list(f.tips)}</section>` : ''}
  </div></div>` : `
  <p class="box warn"><b>Skrót.</b> Są tu potwierdzone fakty. Rotacji, przykładów użycia i kontr jeszcze nie ma.</p>`}
  <div class="cols"><div>
    ${factBox(c)}
    ${c.cls !== '?' ? `<section class="box"><h2>Przewaga klasy</h2><p>${esc(c.cls)} ma przewagę nad <b>${adv}</b>. Słabiej wypada przeciw <b>${weak}</b>.</p></section>` : ''}
    ${byQ.size ? `<section class="box"><h2>Przydaje się w questach</h2><ul>${[...byQ].map(([q, d]) => `<li><a href="#/quest/${q.id}">${esc(q.name)}</a>: ${[...d].map(esc).join(', ')}</li>`).join('')}</ul></section>` : ''}
    ${c.tags.length ? `<section class="box"><h2>Tagi</h2><p>${c.tags.map(t => `<span class="chip">#${esc(t)}</span>`).join(' ')}</p></section>` : ''}
  </div><div>
    <section class="box"><h2>Twoje notatki</h2><textarea id="note" rows="4" aria-label="Twoje notatki o postaci" placeholder="Np. co zadziałało w walce">${esc(S.s.notes[id])}</textarea></section>
    <section class="box"><h2>Źródła</h2>${src.length ? srcList(src) : '<p>Brak oficjalnego opisu w spisie.</p>'}<p class="hint">${f ? `Sprawdzono: ${esc(f.checked)}. Liczby dotyczą: ${esc(f.base)}. Późniejsze zmiany w grze mogły zmienić wartości.` : `Fakty sprawdzono: 2026-12-23.${c.facts?.wikiDate ? ' Ostatnia zmiana strony wiki: ' + esc(c.facts.wikiDate) + '.' : ''}`}</p></section>
  </div></div>`;
  document.getElementById('note').addEventListener('change', e => { const v = e.target.value.trim(); if (v) S.s.notes[id] = v; else delete S.s.notes[id]; save('Notatka zapisana'); });
  app.querySelectorAll('[data-of]').forEach(el => el.addEventListener('change', () => { let v = +el.value; if (el.dataset.of === 'sig') { v = Math.max(0, Math.min(200, v || 0)); el.value = v; } S.s.owned[id][el.dataset.of] = v; save('Zapisano'); }));
  document.getElementById('img').addEventListener('change', async e => {
    const file = e.target.files[0]; if (!file) return;
    try {
      const bmp = await createImageBitmap(file), n = 192, cv = document.createElement('canvas'), m = Math.min(bmp.width, bmp.height); cv.width = cv.height = n;
      cv.getContext('2d').drawImage(bmp, (bmp.width - m) / 2, (bmp.height - m) / 2, m, m, 0, 0, n, n);
      const old = S.s.images[id]; S.s.images[id] = cv.toDataURL('image/jpeg', .82);
      if (!save('Obrazek zapisany')) { if (old) S.s.images[id] = old; else delete S.s.images[id]; }
      pageChamp(id);
    } catch { toast('Nie udało się odczytać obrazka. Użyj pliku JPG, PNG lub WebP.'); }
  });
  document.getElementById('imgdel')?.addEventListener('click', () => { delete S.s.images[id]; save('Obrazek usunięty'); pageChamp(id); });
}

// ---------- questy ----------
const quests = () => [...K.quests, ...S.s.custom];
function pageQuests() {
  app.innerHTML = `<h1>Special Quests</h1><p class="lead">Wybierz quest, ustaw wariant i przypisz postacie do walk. Plan zapisuje się sam.</p>
  <div class="qgrid">${quests().map(q => `<a class="qcard" href="#/quest/${esc(q.id)}"><b>${esc(q.name)}</b>${pill(QST[q.status])}<p>${esc(q.about)}</p><small>${q.paths.length ? `Ścieżki: ${q.paths.filter(x => !x.only).length}` : 'Bez listy walk'}${q.variants.length ? ` · Warianty Carina: ${q.variants.length}` : ''}</small></a>`).join('')}</div>
  <section class="box"><h2>Dodaj własny quest</h2><form id="nq" class="form"><label class="fld"><span>Nazwa</span><input name="n" required maxlength="80"></label>
  <label class="fld"><span>Przeciwnicy, każdy w osobnej linii. Po kresce | możesz dopisać node lub uwagę</span><textarea name="f" rows="5" required placeholder="Hyperion | Unblockable co 15 s"></textarea></label><button class="btn on">Dodaj quest</button></form></section>`;
  document.getElementById('nq').addEventListener('submit', e => {
    e.preventDefault(); const d = new FormData(e.target), name = d.get('n').trim();
    const fights = d.get('f').split('\n').map(l => l.trim()).filter(Boolean).map(l => { const [a, ...r] = l.split('|'); return [a.trim(), [], '', r.join('|').trim()]; }).filter(x => x[0]);
    if (!name || !fights.length) return toast('Podaj nazwę i co najmniej jednego przeciwnika.');
    const q = { id: 'moj-' + Date.now().toString(36), name, status: 'own', checked: new Date().toISOString().slice(0, 10), about: 'Quest dodany przez ciebie.', need: [], plan: [], missing: '', src: [], paths: [{ name: 'Ścieżka', fights }], variants: [] };
    S.s.custom.push(q); if (save('Quest dodany')) location.hash = '#/quest/' + q.id; else S.s.custom.pop();
  });
}
const plan = id => S.s.plans[id] || (S.s.plans[id] = { v: -1, p: 0, f: {}, note: '' });
// Po zmianie układu questu przenosi zapisane wybory na nowe miejsca walk.
function movePlan(p, moved) {
  let n = 0;
  for (const [from, to] of Object.entries(moved || {})) if (p.f[from]) { if (!p.f[to]) p.f[to] = p.f[from]; delete p.f[from]; n++; }
  if (n) save();
}
const allowed = (c, v) => {
  if (!c || !v) return true;
  if (v.cls && !v.cls.includes(c.cls)) return false;
  if (v.names && !v.names.some(n => K.slug(n) === c.id)) return false;
  if (v.tags && !v.tags.some(t => c.tags.includes(t))) return false;
  return true;
};
function suggest(fight, v) {
  const foe = K.find(fight[0]), out = new Map(), add = (c, why, w) => { if (c && allowed(c, v)) { const o = out.get(c.id) || { c, why: [], w: 0 }; if (!o.why.includes(why)) { o.why.push(why); o.w += w; } out.set(c.id, o); } };
  (v?.picks?.[fight[0]]?.[0] || []).forEach((n, i) => add(K.find(n), i ? 'zamiennik od graczy' : 'z głównego składu', 20 - i));
  fight[1].forEach(n => add(K.find(n), 'polecana w źródłach', 6));
  if (foe) {
    (foe.full ? foe.full.bad : []).forEach(x => add(K.find(x.w), x.y, 4));
    all.forEach(c => { if (c.full && c.full.good.some(x => K.slug(x.w) === foe.id)) add(c, 'kontruje tę postać', 4); });
    all.forEach(c => { if (isOwned(c) && CLS[c.cls].beats === foe.cls) add(c, 'przewaga klasy', 1); });
  }
  return [...out.values()].sort((a, b) => isOwned(b.c) - isOwned(a.c) || b.w - a.w || !!b.c.full - !!a.c.full || a.c.name.localeCompare(b.c.name));
}
function pageQuest(id) {
  const q = quests().find(x => x.id === id); if (!q) return pageMissing();
  const p = plan(id); movePlan(p, q.moved);
  const v = q.variants[p.v], open = q.paths.filter(x => !x.only);
  const path = (v?.path && q.paths.find(x => x.key === v.path)) || (q.paths[p.p]?.only ? open[0] : q.paths[p.p]) || open[0], pn = q.paths.indexOf(path);
  const pi = (v?.slot ? v.slot + '-' : '') + (path?.key ?? pn); // wariant ze slotem ma osobny zapis planu
  const okPath = c => !path?.cls || path.cls.includes(c.cls);
  const mine = all.filter(c => isOwned(c) && allowed(c, v) && okPath(c));
  const team = path ? uniq(path.fights.map((_, i) => p.f[pi + '-' + i]?.c).filter(Boolean)) : [];
  const done = path ? path.fights.filter((_, i) => p.f[pi + '-' + i]?.d).length : 0;
  app.innerHTML = `<a class="back" href="#/questy">Wróć do questów</a><h1>${esc(q.name)}</h1><p class="meta">${pill(QST[q.status])}<span>Sprawdzono: ${esc(q.checked)}</span></p><p class="lead">${rich(q.about)}</p>
  ${q.missing ? `<p class="box warn"><b>Czego brakuje:</b> ${rich(q.missing)}</p>` : ''}
  <div class="cols"><div>
  ${q.need.length ? `<section class="box"><h2>Zanim zaczniesz</h2>${list(q.need)}</section>` : ''}
  ${q.plan.length ? `<section class="box"><h2>Plan działania</h2>${list(v?.plan || q.plan)}</section>` : ''}
  ${q.nodes?.length ? `<details class="box rules"${path && q.nodes.length < 7 ? ' open' : ''}><summary>Zasady i nody ogólne (${q.nodes.length})</summary><dl>${q.nodes.map(([n, d]) => `<dt>${esc(n)}</dt><dd>${rich(d)}</dd>`).join('')}</dl></details>` : ''}
  </div><div><section class="box"><h2>Ustawienia planu</h2><div class="form">
   ${q.variants.length ? sel('var', 'Wariant (Carina\'s Challenges)', [['-1', 'Zwykłe przejście'], ...q.variants.map((x, i) => [String(i), `${x.name} (${x.vol})`])], String(p.v)) : ''}
   ${open.length > 1 && !v?.path ? sel('path', 'Ścieżka', open.map(x => [String(q.paths.indexOf(x)), x.name]), String(pn)) : ''}</div>
   ${v ? `<div class="variant"><b>${esc(v.rule)}</b>${v.unsure ? '<p>Warunek pochodzi z wypowiedzi graczy. Przed startem sprawdź go w grze.</p>' : ''}${v.stars ? `<p>Wymagana rzadkość: ${v.stars}★. Przy posiadanych postaciach sprawdź liczbę gwiazdek.</p>` : ''}${v.tip ? `<p>${rich(v.tip)}</p>` : ''}${v.team.length ? `<div class="chs">${v.team.map(n => chLink(n)).join('')}</div>` : ''}</div>` : ''}
   ${path ? `<p><b>Skład z planu (${team.length}):</b> ${team.length ? '' : 'jeszcze pusty'}</p>${v?.size && team.length > v.size ? `<p class="over">Plan używa ${team.length} postaci, a limit to ${v.size}.</p>` : ''}<div class="chs">${team.map(i => chLink(K.champs.get(i)?.name || i)).join('')}</div><p>Ukończone walki: ${done} z ${path.fights.length}</p>` : ''}
   <label class="fld"><span>Notatki do questu</span><textarea id="qn" rows="3">${esc(p.note)}</textarea></label></section></div></div>
  ${path ? `<h2>${esc(path.name)}</h2>${mine.length ? '' : '<p class="hint">Zaznacz posiadane postacie, a pojawią się tutaj na liście wyboru.</p>'}<ol class="fights">${path.fights.map((x, i) => {
    const k = pi + '-' + i, s = p.f[k] || {}, foe = K.find(x[0]), sg = suggest(x, v).filter(o => okPath(o.c)), have = sg.filter(o => isOwned(o.c)), rest = sg.filter(o => !isOwned(o.c)), ids = new Set(have.map(o => o.c.id)), cur = s.c && K.champs.get(s.c);
    const opt = (c, t = '') => `<option value="${c.id}" ${s.c === c.id ? 'selected' : ''}>${esc(c.name)}${t}</option>`;
    return `<li class="fight ${s.d ? 'done' : ''}" data-k="${k}"><div class="foe"><span class="no">${i + 1}</span>${foe ? chLink(x[0]) : `<b>${esc(x[0])}</b>`}${foe && foe.cls !== '?' ? `<small>${clsTag(foe)} klasa z przewagą: ${beatenBy(foe.cls)}</small>` : ''}</div>
    <div class="info">${x[3] ? `<p><b>Node:</b> ${rich(x[3])}</p>` : ''}${x[2] ? `<p>${rich(x[2])}</p>` : ''}${v?.picks?.[x[0]]?.[1] ? `<p><b>Wskazówka:</b> ${rich(v.picks[x[0]][1])}</p>` : ''}
    <div class="chs">${[...have.slice(0, 5), ...rest.slice(0, Math.max(0, 5 - have.length))].map(o => `<span class="sg" title="${esc(o.why.join(', '))}">${chLink(o.c.name)}</span>`).join('') || '<small>Brak potwierdzonej propozycji. Kieruj się klasą i odpornościami.</small>'}</div></div>
    <div class="pick"><label>Twój wybór <select data-c><option value="">Wybierz</option>${cur && !isOwned(cur) ? opt(cur, ' (nie masz)') : cur && !(allowed(cur, v) && okPath(cur)) ? opt(cur, ' (poza wariantem)') : ''}${have.length ? `<optgroup label="Pasują">${have.map(o => opt(o.c)).join('')}</optgroup>` : ''}<optgroup label="Twoje postacie">${mine.filter(c => !ids.has(c.id)).map(c => opt(c)).join('')}</optgroup></select></label>
    <input data-n placeholder="Notatka" aria-label="Notatka do walki ${i + 1}" value="${esc(s.n)}"><label class="chk"><input type="checkbox" data-d ${s.d ? 'checked' : ''}> Wygrana</label></div></li>`;
  }).join('')}</ol>` : '<section class="box"><h2>Lista walk</h2><p>Nie ma jeszcze potwierdzonej listy walk. Możesz dodać własną w sekcji Questy.</p></section>'}
  <div class="acts">${path ? '<button type="button" class="link" id="rst">Wyczyść plan tej ścieżki</button>' : ''}${q.status === 'own' ? '<button type="button" class="link" id="del">Usuń ten quest</button>' : ''}</div>
  ${q.src.length ? `<section class="box"><h2>Źródła</h2>${srcList(q.src)}</section>` : ''}`;
  const redraw = () => { const y = scrollY; pageQuest(id); scrollTo(0, y); };
  document.getElementById('var')?.addEventListener('change', e => { p.v = +e.target.value; save(); redraw(); });
  document.getElementById('path')?.addEventListener('change', e => { p.p = +e.target.value; save(); redraw(); });
  document.getElementById('qn').addEventListener('change', e => { p.note = e.target.value; save('Notatka zapisana'); });
  app.querySelectorAll('.fight').forEach(li => {
    const cell = () => p.f[li.dataset.k] || (p.f[li.dataset.k] = {});
    li.querySelector('[data-c]').addEventListener('change', e => { cell().c = e.target.value; save('Plan zapisany'); redraw(); });
    li.querySelector('[data-n]').addEventListener('change', e => { cell().n = e.target.value; save('Plan zapisany'); });
    li.querySelector('[data-d]').addEventListener('change', e => { cell().d = e.target.checked; save(); redraw(); });
  });
  const twice = (b, label, fn) => b?.addEventListener('click', () => { if (b.dataset.sure) fn(); else { b.dataset.sure = 1; b.textContent = label; } });
  twice(document.getElementById('rst'), 'Na pewno wyczyścić? Kliknij jeszcze raz', () => { for (const k in p.f) if (k.startsWith(pi + '-')) delete p.f[k]; save('Plan wyczyszczony'); redraw(); });
  twice(document.getElementById('del'), 'Na pewno usunąć? Kliknij jeszcze raz', () => { S.s.custom = S.s.custom.filter(x => x.id !== id); delete S.s.plans[id]; save('Quest usunięty'); location.hash = '#/questy'; });
}

// ---------- posiadane, efekty, dane ----------
function pageOwned() {
  const own = all.filter(isOwned);
  app.innerHTML = `<h1>Moje postacie</h1>${own.length ? `<p class="lead">Masz zaznaczone: ${own.length}.</p>${Object.keys(CLS).map(k => { const g = own.filter(c => c.cls === k); return g.length ? `<h2>${k === '?' ? 'Klasa nieznana' : k} (${g.length})</h2><div class="grid">${g.map(c => { const o = S.s.owned[c.id]; return card(c).replace('</span></a>', `</span><span class="rk">${esc(o.stars)}★ ranga ${esc(o.rank)}, sygnatura ${esc(o.sig)}</span></a>`); }).join('')}</div>` : ''; }).join('')}` : ''}
  <section class="box"><h2>${own.length ? 'Dodaj kolejne' : 'Zacznij od zaznaczenia swoich postaci'}</h2><label class="fld wide"><span>Wpisz nazwę</span><input id="add" type="search"></label><div id="addr" class="grid"></div></section>`;
  const inp = document.getElementById('add'), draw = () => { const q = fold(inp.value.trim()); document.getElementById('addr').innerHTML = q ? all.filter(c => !isOwned(c) && fold(c.name).includes(q)).slice(0, 12).map(card).join('') || '<p class="empty">Nie ma takiej postaci do dodania.</p>' : ''; };
  inp.addEventListener('input', draw);
}
function pageEffects() {
  app.innerHTML = `<h1>Efekty</h1><p class="lead">Nazwy są takie jak w grze. Najedź na efekt w dowolnym opisie, a zobaczysz to samo wyjaśnienie.</p><label class="fld wide"><span>Szukaj po angielsku lub po polsku</span><input id="eq" type="search"></label><div id="el" class="elist"></div>`;
  const draw = () => { const q = fold(document.getElementById('eq').value.trim()); document.getElementById('el').innerHTML = K.effects.values().filter(e => fold(e.name + ' ' + e.pl + ' ' + e.kind + ' ' + e.what).includes(q)).sort((a, b) => a.name.localeCompare(b.name)).map(e => { const who = all.filter(c => effOf(c).includes(e.name)); return `<article class="box"><h2>${esc(e.name)} <i>${esc(e.pl)}</i></h2><p class="meta"><span class="chip">${esc(e.kind)}</span>${e.sure === 'w' ? pill(['unv', 'Do sprawdzenia w grze']) : ''}</p><p>${esc(e.what)}</p><p><b>Jak kontrować:</b> ${esc(e.counter)}</p>${who.length ? `<div class="chs">${who.map(c => chLink(c.name)).join('')}</div>` : ''}</article>`; }).join('') || '<p class="empty">Nie ma takiego efektu w słowniku.</p>'; };
  document.getElementById('eq').addEventListener('input', draw); draw();
}
function pageData() {
  const n = k => all.filter(c => status(c) === k).length;
  app.innerHTML = `<h1>Dane</h1><section class="box"><h2>Stan kompendium</h2><table><thead><tr><th>Zakres</th><th>Liczba</th><th>Co to znaczy</th></tr></thead><tbody>
  <tr><td>${pill(STAT.complete)}</td><td>${n('complete')}</td><td>Statystyki, zdolności, synergie, rotacja i kontry.</td></tr>
  <tr><td>${pill(STAT.basic)}</td><td>${n('basic')}</td><td>Zdolności, rotacja i kontry, ale jeszcze bez synergii i oceny stron.</td></tr>
  <tr><td>${pill(STAT.partial)}</td><td>${n('partial')}</td><td>Znana klasa, tagi, zdolności i odporności. Bez rotacji i kontr.</td></tr>
  <tr><td>${pill(STAT.unverified)}</td><td>${n('unverified')}</td><td>Postać istnieje, ale klasa nie jest potwierdzona.</td></tr>
  <tr><td>Questy</td><td>${K.quests.length}</td><td>Kompletne: ${K.quests.filter(q => q.status === 'complete').length}, częściowe: ${K.quests.filter(q => q.status === 'partial').length}, niepotwierdzone: ${K.quests.filter(q => q.status === 'unverified').length}.</td></tr>
  <tr><td>Efekty</td><td>${K.effects.values().length}</td><td>Z oficjalnych opisów: ${K.effects.values().filter(e => e.sure === 'o').length}. Pozostałe z wiedzy ogólnej.</td></tr></tbody></table></section>
  <section class="box"><h2>Kopia zapasowa</h2><p>Posiadane postacie, notatki, obrazki i plany są zapisane w tej przeglądarce. Wyczyszczenie jej danych usunie także je, więc co jakiś czas pobierz kopię.</p><div class="acts"><button type="button" class="btn on" id="ex">Pobierz kopię</button><label class="btn ghost">Wczytaj kopię<input id="im" type="file" accept=".json,application/json" hidden></label></div><p class="hint">Wczytanie kopii zastępuje obecny zapis.</p></section>
  <section class="box"><h2>Źródła ogólne</h2>${srcList(['https://playcontestofchampions.com/news/category/champion-spotlights/', 'https://www.mcocguideblog.com/p/list-of-all-available-champions.html', 'https://www.mcocguideblog.com/2017/05/marvel-contest-of-champions-abilities.html', 'https://www.mcoc-guide.com/champions-tag/'])}</section>
  ${K.problems.length ? `<section class="box warn"><h2>Problemy w plikach danych</h2>${list(K.problems)}</section>` : ''}`;
  document.getElementById('ex').addEventListener('click', () => { const a = document.createElement('a'); a.href = URL.createObjectURL(new Blob([S.export()], { type: 'application/json' })); a.download = `kodeks-areny-${new Date().toISOString().slice(0, 10)}.json`; a.click(); setTimeout(() => URL.revokeObjectURL(a.href), 1000); });
  document.getElementById('im').addEventListener('change', async e => { const f = e.target.files[0]; if (!f) return; try { S.import(await f.text()); toast('Kopia wczytana'); } catch (x) { toast('Nie wczytano kopii. ' + (x instanceof SyntaxError ? 'Plik jest uszkodzony.' : x.message)); } e.target.value = ''; });
}
function pageMissing() { app.innerHTML = '<h1>Nie ma takiej strony</h1><p><a href="#/postaci">Przejdź do listy postaci</a></p>'; }

// ---------- nawigacja ----------
const NAV = [['postaci', 'Postaci'], ['questy', 'Special Quests'], ['moje', 'Moje postacie'], ['efekty', 'Efekty'], ['dane', 'Dane']];
const PAGES = { postaci: pageChamps, postac: pageChamp, questy: pageQuests, quest: pageQuest, moje: pageOwned, efekty: pageEffects, dane: pageData };
const POS = {}; let cur = '';
function route() {
  POS[cur] = lastY; const [, a = 'postaci', b] = location.hash.split('/'); hideTip(); cur = location.hash;
  const sec = { postac: 'postaci', quest: 'questy' }[a] || a;
  document.getElementById('nav').innerHTML = NAV.map(([k, t]) => `<a href="#/${k}" ${k === sec ? 'aria-current="page"' : ''}>${t}</a>`).join('');
  (PAGES[a] || pageMissing)(b && decodeURIComponent(b));
  document.title = (app.querySelector('h1')?.textContent || 'Kodeks') + ' | Kodeks Areny';
  scrollTo(0, a === 'postaci' ? POS[cur] || 0 : 0);
}
let lastY = 0; addEventListener('scroll', () => { lastY = scrollY; }, { passive: true });
document.addEventListener('click', e => {
  const b = e.target.closest('[data-own]'); if (!b) return;
  const id = b.dataset.own, c = K.champs.get(id);
  if (S.s.owned[id]) { delete S.s.owned[id]; save(c.name + ': usunięto z posiadanych'); } else { S.s.owned[id] = { stars: 6, rank: 1, sig: 0 }; save(c.name + ': dodano do posiadanych'); }
  const y = scrollY, h = location.hash.split('/')[1] || 'postaci';
  if (h === 'postaci') drawGrid(); else if (h === 'moje') { const v = document.getElementById('add').value; pageOwned(); const i = document.getElementById('add'); i.value = v; i.dispatchEvent(new Event('input')); } else pageChamp(id);
  scrollTo(0, y); document.querySelector(`[data-own="${id}"]`)?.focus({ preventScroll: true });
});
addEventListener('hashchange', route); route();
})();
