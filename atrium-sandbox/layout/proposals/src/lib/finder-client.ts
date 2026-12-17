// Client-side filtering for the training finder, shared by all proposals.
// Markup contract:
//   [data-finder]                      root
//   select|input[data-filter=<key>]    a filter; value "" means "all". Radios/checkboxes work too.
//   [data-training][data-<key>=<v>]    a row/card; hidden when it does not match
//   [data-count]                       receives the number of visible trainings
//   [data-empty]                       shown only when nothing matches
//   [data-reset]                       button that clears all filters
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

    const apply = () => {
      const f = current();
      let n = 0;
      for (const r of rows) {
        const ok = Object.entries(f).every(([k, v]) => r.dataset[k] === v);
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
