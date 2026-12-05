/* Shared by the homepage and the library search page. */
window.librarySearch = (() => {
  const fold = value => String(value ?? '').normalize('NFD').replace(/\p{M}/gu, '').replace(/đ/gi, 'd').toLowerCase();
  let pending;
  async function json(url) {
    const response = await fetch(url);
    if (!response.ok) throw Error('Search data unavailable');
    return response.json();
  }
  async function load() {
    const manifest = await json('/search-index.json');
    const rows = [...manifest.extra];
    for (let i = 0; i < manifest.shards.length; i += 4) {
      const batches = await Promise.all(manifest.shards.slice(i, i + 4).map(json));
      for (const batch of batches) rows.push(...batch);
    }
    return rows.map(row => ({
      ...row, heading: fold(row.title),
      body: fold([row.category, row.year, ...(row.topics || []), row.description, row.keywords].join(' '))
    }));
  }
  return {
    rows() {
      if (!pending) pending = load().catch(error => { pending = undefined; throw error; });
      return pending;
    },
    find(rows, query) {
      const terms = fold(query).trim().split(/\s+/).filter(Boolean);
      return rows.filter(row => terms.every(t => row.heading.includes(t) || row.body.includes(t)))
        .map(row => ({row, score: terms.filter(t => row.heading.includes(t)).length}))
        .sort((a, b) => b.score - a.score).map(hit => hit.row);
    }
  };
})();
