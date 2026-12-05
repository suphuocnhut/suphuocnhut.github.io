(async () => {
  const form = document.querySelector('#global-search');
  const {q, section, year, topic} = form.elements;
  const status = document.querySelector('#status');
  const results = document.querySelector('#results');
  const pager = document.querySelector('#pager');
  status.textContent = 'Đang tải thư viện…';
  try {
    const rows = await librarySearch.rows();
    const options = (select, values) => {
      for (const value of values) select.add(new Option(value, value));
    };
    options(year, [...new Set(rows.map(row => row.year).filter(Boolean))].sort((a,b) => b-a));
    options(topic, [...new Set(rows.flatMap(row => row.topics || []))].sort((a,b) => a.localeCompare(b,'vi')));
    function render() {
      const params = new URLSearchParams(location.search);
      for (const control of [q, section, year, topic]) control.value = params.get(control.name) || '';
      const filtered = rows.filter(row => {
        const key = row.section || 'gioi-thieu';
        return (!section.value || key === section.value || key.startsWith(section.value + '/')) &&
          (!year.value || String(row.year) === year.value) && (!topic.value || row.topics?.includes(topic.value));
      });
      const found = librarySearch.find(filtered, q.value);
      const pages = Math.max(1, Math.ceil(found.length / 20));
      const current = Math.max(1, Math.min(pages, parseInt(params.get('page'), 10) || 1));
      status.textContent = found.length + ' kết quả';
      results.replaceChildren();
      for (const row of found.slice((current-1)*20, current*20)) {
        const link = document.createElement('a');
        link.className = 'search-result';
        link.href = row.url;
        for (const [tag, value] of [['small',row.category], ['h2',row.title], ['p',row.description]]) {
          const el = document.createElement(tag);
          el.textContent = value;
          link.append(el);
        }
        results.append(link);
      }
      pager.replaceChildren();
      for (const [n,label] of [[current-1,'← Trang trước'],[current+1,'Trang sau →']]) {
        if (n < 1 || n > pages) continue;
        const link = document.createElement('a');
        params.set('page', n);
        link.href = '?' + params;
        link.textContent = label;
        pager.append(link);
      }
    }
    function submit(event) {
      event.preventDefault();
      const params = new URLSearchParams(new FormData(form));
      history.pushState(null, '', '?' + params);
      render();
    }
    form.addEventListener('submit', submit);
    for (const select of [section, year, topic]) select.addEventListener('change', submit);
    window.addEventListener('popstate', render);
    render();
  } catch {
    status.textContent = 'Chưa thể tải dữ liệu tìm kiếm. Vui lòng tải lại trang.';
  }
})();
