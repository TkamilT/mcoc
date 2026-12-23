// Rejestr danych i zapis lokalny. Pliki z folderu data/ wywołują metody KODEKS.
const KODEKS = (() => {
  const slug = s => s.toLowerCase().replace(/['’.]/g, '').replace(/[^a-z0-9]+/g, '-').replace(/^-|-$/g, '');
  const champs = new Map(), effects = new Map(), tags = new Map(), quests = [], problems = [];

  const find = name => champs.get(slug(name));
  const need = (name, where) => { const c = find(name); if (!c) problems.push(`${where}: nie ma w spisie postaci "${name}"`); return c; };

  const api = {
    slug, champs, effects, tags, quests, problems, find,
    roster(list) {
      for (const [name, cls, year, spot] of list)
        champs.set(slug(name), { id: slug(name), name, cls, year, spot, tags: [], facts: null, full: null });
    },
    effects_(list) { for (const [name, kind, pl, what, counter, sure] of list) effects.set(name, { name, kind, pl, what, counter, sure }); },
    facts(list) {
      for (const [name, tagList, main, other, traits, imm, short, wiki, wikiDate] of list) {
        const c = need(name, 'Fakty'); if (!c) continue;
        c.tags = tagList;
        c.facts = { main, other, traits, imm: imm.map(([e, level, note]) => ({ e, level, note: note || '' })), short: !!short, wiki, wikiDate };
        for (const t of tagList) { if (!tags.has(t)) tags.set(t, []); tags.get(t).push(c); }
      }
    },
    champion(data) {
      const c = need(data.name, 'Pełny opis'); if (!c) return;
      const vs = a => (a || []).map(x => Array.isArray(x) ? { w: x[0], y: x[1], b: x[2] || 'w' } : x);
      c.full = { checked: '2026-12-23', base: '6★, najwyższa ranga, sygnatura 200', effects: [], immun: [], resist: [], tips: [], syn: [], pros: [], cons: [], ...data, good: vs(data.good), bad: vs(data.bad) };
    },
    // Uzupełnia wcześniejszy wpis o brakujące sekcje.
    // Krótszy zapis pełnego opisu; "how" to obiekt { "Nagłówek": ["punkt", …] }, reszta pól trafia do "more".
    wpis(name, summary, who, pros, cons, how, sp, sig, syn, uses, rot, more = {}) {
      this.champion({ name, summary, who, pros, cons, how: Object.entries(how).map(([t, b]) => ({ t, b })), sp, sig, syn, uses, rot, ...more });
    },
    extra(name, data) { const c = need(name, 'Uzupełnienie'); if (c?.full) Object.assign(c.full, data); else if (c) problems.push(`Uzupełnienie: ${name} nie ma opisu`); },
    stats(list) { for (const [name, t, released] of list) { const c = need(name, 'Statystyki'); if (c) Object.assign(c, { stats: t, released }); } },
    quest(q) { quests.push(q); }
  };
  // Nazwa "effects" służy w plikach danych do dodawania, a w aplikacji do odczytu.
  api.effects = Object.assign(list => api.effects_(list), { get: n => effects.get(n), values: () => [...effects.values()], has: n => effects.has(n) });

  // ---------- zapis lokalny ----------
  const KEY = 'kodeks-areny-v1';
  const empty = () => ({ wersja: 1, owned: {}, notes: {}, images: {}, plans: {}, custom: [] });
  let state = empty();
  try { const raw = localStorage.getItem(KEY); if (raw) state = { ...empty(), ...JSON.parse(raw) }; } catch (e) { problems.push('Nie udało się odczytać zapisu: ' + e.message); }
  api.store = {
    get s() { return state; },
    save() {
      try { localStorage.setItem(KEY, JSON.stringify(state)); return true; }
      catch (e) { return false; }
    },
    export: () => JSON.stringify(state, null, 1),
    import(text) {
      const d = JSON.parse(text);
      if (!d || typeof d !== 'object' || d.wersja !== 1) throw new Error('To nie jest kopia z Kodeksu Areny.');
      const e = empty(), out = { wersja: 1 };
      for (const k of ['owned', 'notes', 'images', 'plans']) out[k] = d[k] && typeof d[k] === 'object' && !Array.isArray(d[k]) ? d[k] : e[k];
      out.custom = Array.isArray(d.custom) ? d.custom.filter(q => q && typeof q.id === 'string' && Array.isArray(q.paths)) : [];
      for (const k in out.images) if (!/^data:image\/(jpeg|png|webp);base64,[A-Za-z0-9+/=]+$/.test(out.images[k])) delete out.images[k];
      const prev = state; state = out;
      if (!this.save()) { state = prev; throw new Error('Za mało miejsca w pamięci przeglądarki.'); }
    }
  };
  return api;
})();
