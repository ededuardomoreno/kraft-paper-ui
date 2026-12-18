(() => {
  const searchButton = document.querySelector('[data-search-open]');
  const sidebarLinks = [...document.querySelectorAll('.docs-sidebar a')];
  const search = document.createElement('dialog');
  search.className = 'docs-search-dialog';
  search.setAttribute('aria-label', 'Search documentation');
  search.innerHTML = `<form method="dialog">
      <label class="kp-field">Search documentation<input class="kp-input" type="search" autofocus></label>
      <button class="kp-action" type="submit">Close</button>
    </form><p role="status"></p><ul></ul>`;
  document.body.append(search);
  const field = search.querySelector('input');
  const results = search.querySelector('ul');
  const status = search.querySelector('[role=status]');

  function updateResults() {
    const query = field.value.trim().toLowerCase();
    const matching = sidebarLinks.filter(link =>
      query.split(/\s+/).every(term => link.textContent.toLowerCase().includes(term)));
    results.replaceChildren(...matching.map(link => {
      const item = document.createElement('li');
      const result = link.cloneNode(true);
      result.removeAttribute('aria-current');
      item.append(result);
      return item;
    }));
    status.textContent = matching.length ? matching.length + ' results' : 'No matching pages';
  }

  function openSearch() {
    if (document.querySelector('dialog[open]')) return;
    field.value = '';
    updateResults();
    search.showModal();
  }
  searchButton.hidden = false;
  searchButton.addEventListener('click', openSearch);
  field.addEventListener('input', updateResults);
  field.addEventListener('keydown', event => {
    if (event.key !== 'Enter') return;
    event.preventDefault();
    results.querySelector('a')?.click();
  });
  results.addEventListener('click', event => {
    if (event.target.closest('a')) search.close();
  });
  document.addEventListener('keydown', event => {
    if (!(event.metaKey || event.ctrlKey) || event.key.toLowerCase() !== 'k') return;
    event.preventDefault();
    openSearch();
  });

  document.querySelectorAll('.docs-code pre code').forEach(block => {
    const raw = block.textContent;
    const esc = s => s.replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;');
    block.innerHTML = esc(raw).replace(
      /(&lt;\/?)([\w-]+)([\s\S]*?)(\/?&gt;)/g,
      (_, open, tag, attrs, close) => {
        const hiAttrs = attrs.replace(
          /([\w:-]+)(=)(".*?"|'.*?')/g,
          '<span class="docs-tok-attr">$1</span><span class="docs-tok-punct">$2</span><span class="docs-tok-str">$3</span>'
        );
        return `<span class="docs-tok-punct">${open}</span><span class="docs-tok-tag">${tag}</span>${hiAttrs}<span class="docs-tok-punct">${close}</span>`;
      }
    );
  });

  if (!navigator.clipboard?.writeText) return;
  for (const button of document.querySelectorAll('[data-copy]')) {
    button.hidden = false;
    button.addEventListener('click', async () => {
      const code = button.closest('.docs-code').querySelector('code');
      try {
        await navigator.clipboard.writeText(code.textContent);
        button.textContent = 'Copied';
      } catch {
        const range = document.createRange();
        range.selectNodeContents(code);
        const selection = window.getSelection();
        selection.removeAllRanges();
        selection.addRange(range);
        button.textContent = 'Code selected';
      }
    });
  }
})();
