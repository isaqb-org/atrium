// Client-side filtering for the training finder, shared by all proposals.
// Markup contract:
//   [data-finder]                      root
//   select|input[data-filter=<key>]    a filter; value "" means "all". Radios/checkboxes work too.
//   [data-training][data-<key>=<v>]    a row/card; hidden when it does not match
//   [data-count]                       receives the number of visible trainings
//   [data-empty]                       shown only when nothing matches
//   [data-reset]                       button that clears all filters
//   select[data-off-when="level=Foundation"][data-off-text="…"]
//                                      a filter that makes no sense with that value of another one: it is cleared,
//                                      switched off, and its first option says why
// In every select, an option that would find nothing with the other filters is greyed out.
// Filters are mirrored into the URL query (?level=Advanced&module=DDD), so a filtered view can be linked.
export function initFinder(root: ParentNode = document) {
  root.querySelectorAll<HTMLElement>('[data-finder]').forEach((finder) => {
    const controls = [...finder.querySelectorAll<HTMLInputElement | HTMLSelectElement>('[data-filter]')];
    const rows = [...finder.querySelectorAll<HTMLElement>('[data-training]')];
    const params = new URLSearchParams(location.search);

    for (const c of controls) {
      const v = params.get(c.dataset.filter!);
      if (v === null) continue;
      if (c instanceof HTMLInputElement && (c.type === 'radio' || c.type === 'checkbox')) c.checked = c.value === v;
      else c.value = v;
    }

    const current = () => {
      const f: Record<string, string> = {};
      for (const c of controls) {
        if (c instanceof HTMLInputElement && (c.type === 'radio' || c.type === 'checkbox')) {
          if (c.checked && c.value) f[c.dataset.filter!] = c.value;
        } else if (c.value) f[c.dataset.filter!] = c.value;
      }
      return f;
    };

    const selects = controls.filter((c): c is HTMLSelectElement => c instanceof HTMLSelectElement);
    const allText = new Map(selects.map((s) => [s, s.options[0].text]));
    const matches = (r: HTMLElement, f: Record<string, string>) => Object.entries(f).every(([k, v]) => r.dataset[k] === v);

    /** Switches off filters that make no sense now, and greys out options that would find nothing. */
    const narrow = () => {
      for (const s of selects) {
        const [key, value] = (s.dataset.offWhen ?? '').split('=');
        const off = !!key && current()[key] === value;
        if (off) s.value = '';
        s.disabled = off;
        s.options[0].text = off ? s.dataset.offText! : allText.get(s)!;
      }
      const f = current();
      for (const s of selects) {
        const { [s.dataset.filter!]: _own, ...others } = f;
        const found = new Set(rows.filter((r) => matches(r, others)).map((r) => r.dataset[s.dataset.filter!]));
        for (const o of s.options) if (o.value) o.disabled = !found.has(o.value) && !o.selected;
      }
    };

    const apply = () => {
      narrow();
      const f = current();
      let n = 0;
      for (const r of rows) {
        const ok = matches(r, f);
        r.hidden = !ok;
        if (ok) n++;
      }
      finder.querySelectorAll('[data-count]').forEach((e) => (e.textContent = String(n)));
      finder.querySelectorAll<HTMLElement>('[data-empty]').forEach((e) => (e.hidden = n > 0));
      const q = new URLSearchParams(f).toString();
      history.replaceState(null, '', q ? `?${q}` : location.pathname);
      finder.dispatchEvent(new CustomEvent('finder:change', { detail: { filters: f, count: n } }));
    };

    controls.forEach((c) => c.addEventListener('change', apply));
    finder.querySelectorAll('[data-reset]').forEach((b) =>
      b.addEventListener('click', (e) => {
        e.preventDefault();
        for (const c of controls) {
          if (c instanceof HTMLInputElement && (c.type === 'radio' || c.type === 'checkbox')) c.checked = c.value === '';
          else c.value = '';
        }
        apply();
      }),
    );
    apply();
  });
}
