(() => {
  const esc = s => s.replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;');
  const inComponentsDir = /\/components\//.test(location.pathname);
  const toWeb = path => (inComponentsDir ? '../' + path : path);
  const toComp = file => (inComponentsDir ? file : 'components/' + file);
  const currentFile = location.pathname.split('/').pop() || 'guide.html';

  // Single source of truth for the sidebar, Spotlight search, and Prev/Next pager.
  const NAV = [
    {
      heading: 'Get started',
      items: [
        { title: 'Introduction', href: toWeb('guide.html'), match: 'guide.html' },
        { title: 'Installation', href: toWeb('guide.html#install') },
        { title: 'Implement a component', href: toWeb('guide.html#implementation') },
        { title: 'Project structure', href: toWeb('guide.html#structure') },
        { title: 'Coverage and release status', href: toWeb('guide.html#coverage') },
        { title: 'Next.js', href: toWeb('nextjs.html'), match: 'nextjs.html' },
        { title: 'Vite', href: toWeb('vite.html'), match: 'vite.html' },
        { title: 'iOS (SwiftUI)', href: toWeb('ios.html'), match: 'ios.html' },
        { title: 'Android (Compose)', href: toWeb('android.html'), match: 'android.html' },
      ],
    },
    {
      heading: 'Actions',
      section: true,
      components: true,
      items: [
        { title: 'Button', href: toComp('button.html'), match: 'button.html' },
        { title: 'Icon button', href: toComp('icon-button.html'), match: 'icon-button.html' },
        { title: 'Slide button', href: toComp('slide-action.html'), match: 'slide-action.html' },
        { title: 'Expiring button', href: toComp('expiring-button.html'), match: 'expiring-button.html' },
        { title: 'Toolbar', href: toComp('toolbar.html'), match: 'toolbar.html' },
      ],
    },
    {
      heading: 'Inputs',
      section: true,
      components: true,
      items: [
        { title: 'Text input', href: toComp('text-input.html'), match: 'text-input.html' },
        { title: 'Floating input', href: toComp('floating-input.html'), match: 'floating-input.html' },
        { title: 'OTP input', href: toComp('otp.html'), match: 'otp.html' },
        { title: 'Select', href: toComp('select.html'), match: 'select.html' },
        { title: 'Multiselect', href: toComp('multiselect.html'), match: 'multiselect.html' },
        { title: 'Text area', href: toComp('textarea.html'), match: 'textarea.html' },
        { title: 'Checkbox', href: toComp('checkbox.html'), match: 'checkbox.html' },
        { title: 'Radio', href: toComp('radio.html'), match: 'radio.html' },
        { title: 'Toggle switch', href: toComp('switch.html'), match: 'switch.html' },
        { title: 'Segmented control', href: toComp('segmented-control.html'), match: 'segmented-control.html' },
        { title: 'Date picker', href: toComp('date-picker.html'), match: 'date-picker.html' },
      ],
    },
    {
      heading: 'Data & display',
      section: true,
      components: true,
      items: [
        { title: 'Avatar', href: toComp('avatar.html'), match: 'avatar.html' },
        { title: 'Switcher', href: toComp('org-switcher.html'), match: 'org-switcher.html' },
        { title: 'Tag and status', href: toComp('tag-status.html'), match: 'tag-status.html' },
        { title: 'Chips', href: toComp('chips.html'), match: 'chips.html' },
        { title: 'Rolling number', href: toComp('rolling-number.html'), match: 'rolling-number.html' },
        { title: 'Card', href: toComp('card.html'), match: 'card.html' },
        { title: 'Table', href: toComp('table.html'), match: 'table.html' },
        { title: 'Timeline', href: toComp('timeline.html'), match: 'timeline.html' },
        { title: 'Vote note', href: toComp('vote-note.html'), match: 'vote-note.html' },
        { title: 'Map polygon', href: toComp('map-polygon.html'), match: 'map-polygon.html' },
      ],
    },
    {
      heading: 'Navigation',
      section: true,
      components: true,
      items: [
        { title: 'Tabs', href: toComp('tabs.html'), match: 'tabs.html' },
        { title: 'Accordion', href: toComp('accordion.html'), match: 'accordion.html' },
        { title: 'Drop menu', href: toComp('drop-menu.html'), match: 'drop-menu.html' },
        { title: 'Section links', href: toComp('section-links.html'), match: 'section-links.html' },
        { title: 'Dock', href: toComp('dock.html'), match: 'dock.html' },
        { title: 'Pagination', href: toComp('pagination.html'), match: 'pagination.html' },
      ],
    },
    {
      heading: 'Feedback & overlays',
      section: true,
      components: true,
      items: [
        { title: 'Alerts', href: toComp('alerts.html'), match: 'alerts.html' },
        { title: 'Banner', href: toComp('banner.html'), match: 'banner.html' },
        { title: 'Poptart', href: toComp('poptart.html'), match: 'poptart.html' },
        { title: 'Tooltip', href: toComp('tooltip.html'), match: 'tooltip.html' },
        { title: 'Popover dialog', href: toComp('popover-dialog.html'), match: 'popover-dialog.html' },
        { title: 'Modal and toast', href: toComp('modal-toast.html'), match: 'modal-toast.html' },
        { title: 'Bottom sheet', href: toComp('bottom-sheet.html'), match: 'bottom-sheet.html' },
        { title: 'Spotlight', href: toComp('spotlight.html'), match: 'spotlight.html' },
        { title: 'Feedback', href: toComp('feedback.html'), match: 'feedback.html' },
      ],
    },
    {
      heading: 'Design',
      items: [
        { title: 'Foundation tokens', href: toWeb('foundations.html'), match: 'foundations.html' },
      ],
    },
  ];

  // 1. Hydrate sidebar from the single manifest so every page stays in sync.
  const sidebarNav = document.querySelector('.docs-sidebar nav');
  let navMarkup = '';
  if (sidebarNav) {
    const parts = [];
    for (const group of NAV) {
      parts.push(`<p${group.section ? ' class="docs-sidebar-section"' : ''}>${esc(group.heading)}</p>`);
      for (const item of group.items) {
        const isCurrent = item.match && item.match === currentFile;
        parts.push(`<a href="${item.href}"${isCurrent ? ' aria-current="page"' : ''}>${esc(item.title)}</a>`);
      }
    }
    navMarkup = parts.join('');
    sidebarNav.innerHTML = navMarkup;
  }

  // 1b. Header actions: version badge, GitHub link, and mobile drawer toggle.
  const header = document.querySelector('.docs-header');
  const searchButton = document.querySelector('[data-search-open]');
  if (header && searchButton && !header.querySelector('.docs-header-actions')) {
    const brand = header.querySelector('.docs-brand');
    if (brand && !header.querySelector('.docs-version')) {
      const ver = document.createElement('a');
      ver.className = 'docs-version';
      ver.href = 'https://www.npmjs.com/package/kraft-paper-ui';
      ver.target = '_blank';
      ver.rel = 'noopener';
      ver.textContent = 'v0.2.0';
      ver.setAttribute('aria-label', 'kraft-paper-ui version 0.2.0 on npm');
      brand.after(ver);
    }

    const actionsWrap = document.createElement('div');
    actionsWrap.className = 'docs-header-actions';
    searchButton.before(actionsWrap);
    actionsWrap.append(searchButton);

    const gh = document.createElement('a');
    gh.className = 'docs-gh';
    gh.href = 'https://github.com/ededuardomoreno/kraft-paper-ui';
    gh.target = '_blank';
    gh.rel = 'noopener';
    gh.setAttribute('aria-label', 'Kraft Paper UI on GitHub');
    gh.innerHTML = '<svg viewBox="0 0 256 256" fill="currentColor" aria-hidden="true"><path d="M208.3,75.68A59.74,59.74,0,0,0,202.93,28,8,8,0,0,0,196,24a59.75,59.75,0,0,0-48,24H124A59.75,59.75,0,0,0,76,24a8,8,0,0,0-6.93,4,59.78,59.78,0,0,0-5.38,47.68A58.14,58.14,0,0,0,56,104v8a56.06,56.06,0,0,0,48.44,55.47A39.8,39.8,0,0,0,96,192v8H72a24,24,0,0,1-24-24A40,40,0,0,0,8,136a8,8,0,0,0,0,16,24,24,0,0,1,24,24,40,40,0,0,0,40,40H96v16a8,8,0,0,0,16,0V192a24,24,0,0,1,48,0v40a8,8,0,0,0,16,0V192a39.8,39.8,0,0,0-8.44-24.53A56.06,56.06,0,0,0,216,112v-8A58,58,0,0,0,208.3,75.68Z"/></svg>';
    actionsWrap.append(gh);

    if (navMarkup) {
      const menuBtn = document.createElement('button');
      menuBtn.type = 'button';
      menuBtn.className = 'docs-menu-btn';
      menuBtn.setAttribute('aria-label', 'Open navigation menu');
      menuBtn.innerHTML = '<svg viewBox="0 0 256 256" fill="currentColor" aria-hidden="true"><path d="M224,128a8,8,0,0,1-8,8H40a8,8,0,0,1,0-16H216A8,8,0,0,1,224,128ZM40,72H216a8,8,0,0,0,0-16H40a8,8,0,0,0,0,16ZM216,184H40a8,8,0,0,0,0,16H216a8,8,0,0,0,0-16Z"/></svg>';
      actionsWrap.append(menuBtn);

      const drawer = document.createElement('dialog');
      drawer.className = 'docs-mobile-drawer';
      drawer.setAttribute('aria-label', 'Documentation navigation');
      drawer.innerHTML =
        '<div class="docs-mobile-drawer-head">' +
          '<span class="docs-brand"><span class="docs-mark" aria-hidden="true"></span>Kraft Paper UI</span>' +
          '<button type="button" class="kp-action" data-variant="tertiary" data-size="sm" data-drawer-close>Close</button>' +
        '</div>' +
        `<nav aria-label="Mobile documentation">${navMarkup}</nav>`;
      document.body.append(drawer);

      menuBtn.addEventListener('click', () => { if (!drawer.open) drawer.showModal(); });
      drawer.querySelector('[data-drawer-close]').addEventListener('click', () => drawer.close());
      drawer.addEventListener('click', event => {
        if (event.target === drawer || event.target.closest('a')) drawer.close();
      });
    }
  }

  // 1c. Outline scrollspy (reusable when #api is injected).
  const runScrollspy = () => {
    const outlineLinks = [...document.querySelectorAll('.docs-outline a[href^="#"]')];
    if (!outlineLinks.length || !('IntersectionObserver' in window)) return;
    const targets = outlineLinks
      .map(link => ({ link, el: document.getElementById(link.getAttribute('href').slice(1)) }))
      .filter(t => t.el);
    const setOutline = activeLink => {
      for (const { link } of targets) {
        if (link === activeLink) link.setAttribute('aria-current', 'location');
        else link.removeAttribute('aria-current');
      }
    };
    if (targets.length) setOutline(targets[0].link);
    const observer = new IntersectionObserver(entries => {
      const visible = entries.filter(e => e.isIntersecting).sort((a, b) => a.boundingClientRect.top - b.boundingClientRect.top);
      if (!visible.length) return;
      const match = targets.find(t => t.el === visible[0].target);
      if (match) setOutline(match.link);
    }, { rootMargin: '-88px 0px -65% 0px', threshold: 0 });
    for (const { el } of targets) observer.observe(el);
  };
  runScrollspy();

  // 2. Append Previous / Next component pagination on component pages.
  const main = document.querySelector('main.docs-main');
  if (inComponentsDir && main && !main.querySelector('.docs-pager')) {
    const flat = NAV.filter(g => g.components).flatMap(g => g.items);
    const idx = flat.findIndex(item => item.match === currentFile);
    if (idx !== -1) {
      const prev = flat[idx - 1];
      const next = flat[idx + 1];
      const pager = document.createElement('nav');
      pager.className = 'docs-pager';
      pager.setAttribute('aria-label', 'Component pagination');
      pager.innerHTML =
        (prev
          ? `<a href="${prev.href}" data-dir="prev"><span>← Previous</span><strong>${esc(prev.title)}</strong></a>`
          : '<span class="docs-pager-spacer"></span>') +
        (next
          ? `<a href="${next.href}" data-dir="next"><span>Next →</span><strong>${esc(next.title)}</strong></a>`
          : '<span class="docs-pager-spacer"></span>');
      main.append(pager);
    }

    // 2b. Load generated Props / API table for typed React components.
    const renderApi = () => {
      const entries = window.KP_API?.[currentFile];
      if (!entries?.length || document.getElementById('api')) return;
      const section = document.createElement('section');
      section.id = 'api';
      const blocks = entries.map(entry => {
        const rows = entry.props.map(p =>
          `<tr><td><code>${esc(p.name)}</code>${p.required ? '<span class="docs-api-req" title="Required">*</span>' : ''}</td>` +
          `<td class="docs-api-type">${esc(p.type)}</td>` +
          `<td>${p.required ? 'Required' : 'Optional'}</td></tr>`
        ).join('');
        return (
          `<div class="docs-api-head"><h3>${esc(entry.name)}</h3>` +
          `<span class="docs-api-meta">${esc(entry.source)}${entry.extends ? ` · extends ${esc(entry.extends)}` : ''}</span></div>` +
          `<div class="kp-card" style="overflow-x:auto;margin-bottom:16px"><table class="kp-table">` +
          `<thead><tr><th>Prop</th><th>Type</th><th>Required</th></tr></thead><tbody>${rows}</tbody></table></div>`
        );
      }).join('');
      section.innerHTML = `<h2>API reference</h2><p>Typed React props generated directly from <code>src/</code>.</p>${blocks}`;
      const existingPager = main.querySelector('.docs-pager');
      if (existingPager) existingPager.before(section);
      else main.append(section);

      const outlineNav = document.querySelector('.docs-outline nav');
      if (outlineNav && !outlineNav.querySelector('a[href="#api"]')) {
        const link = document.createElement('a');
        link.href = '#api';
        link.textContent = 'API reference';
        outlineNav.append(link);
        runScrollspy();
      }
    };
    if (window.KP_API) {
      renderApi();
    } else {
      const s = document.createElement('script');
      s.src = toWeb('api-data.js?v=20261218-docs-api');
      s.async = true;
      s.onload = renderApi;
      document.head.append(s);
    }
  }

  // 3. Spotlight search powered by the same single manifest + Phosphor Fill icons.
  if (searchButton) {
    const svg = d => `<svg viewBox="0 0 256 256" fill="currentColor" aria-hidden="true"><path d="${d}"/></svg>`;
    const ITEM_ICONS = {
      'Introduction': svg('M240,56V200a8,8,0,0,1-8,8H160a24,24,0,0,0-24,23.94,7.9,7.9,0,0,1-5.12,7.55A8,8,0,0,1,120,232a24,24,0,0,0-24-24H24a8,8,0,0,1-8-8V56a8,8,0,0,1,8-8H88a32,32,0,0,1,32,32v87.73a8.17,8.17,0,0,0,7.47,8.25,8,8,0,0,0,8.53-8V80a32,32,0,0,1,32-32h64A8,8,0,0,1,240,56Z'),
      'Installation': svg('M224,144v64a8,8,0,0,1-8,8H40a8,8,0,0,1-8-8V144a8,8,0,0,1,16,0v56H208V144a8,8,0,0,1,16,0Zm-101.66,5.66a8,8,0,0,0,11.32,0l40-40A8,8,0,0,0,168,96H136V32a8,8,0,0,0-16,0V96H88a8,8,0,0,0-5.66,13.66Z'),
      'Implement a component': svg('M216,40H40A16,16,0,0,0,24,56V200a16,16,0,0,0,16,16H216a16,16,0,0,0,16-16V56A16,16,0,0,0,216,40ZM92.8,145.6a8,8,0,1,1-9.6,12.8l-32-24a8,8,0,0,1,0-12.8l32-24a8,8,0,0,1,9.6,12.8L69.33,128Zm58.89-71.4-32,112a8,8,0,1,1-15.38-4.4l32-112a8,8,0,0,1,15.38,4.4Zm53.11,60.2-32,24a8,8,0,0,1-9.6-12.8L186.67,128,163.2,110.4a8,8,0,1,1,9.6-12.8l32,24a8,8,0,0,1,0,12.8Z'),
      'Project structure': svg('M245,110.64A16,16,0,0,0,232,104H216V88a16,16,0,0,0-16-16H130.67L102.94,51.2a16.14,16.14,0,0,0-9.6-3.2H40A16,16,0,0,0,24,64V208h0a8,8,0,0,0,8,8H211.1a8,8,0,0,0,7.59-5.47l28.49-85.47A16.05,16.05,0,0,0,245,110.64ZM93.34,64,123.2,86.4A8,8,0,0,0,128,88h72v16H69.77a16,16,0,0,0-15.18,10.94L40,158.7V64Z'),
      'Coverage and release status': svg('M128,24A104,104,0,1,0,232,128,104.11,104.11,0,0,0,128,24Zm45.66,85.66-56,56a8,8,0,0,1-11.32,0l-24-24a8,8,0,0,1,11.32-11.32L112,148.69l50.34-50.35a8,8,0,0,1,11.32,11.32Z'),
    };
    const DIAMONDS_FOUR = svg('M82.34,69.66a8,8,0,0,1,0-11.32l40-40a8,8,0,0,1,11.32,0l40,40a8,8,0,0,1,0,11.32l-40,40a8,8,0,0,1-11.32,0Zm51.32,76.68a8,8,0,0,0-11.32,0l-40,40a8,8,0,0,0,0,11.32l40,40a8,8,0,0,0,11.32,0l40-40a8,8,0,0,0,0-11.32Zm104-24-40-40a8,8,0,0,0-11.32,0l-40,40a8,8,0,0,0,0,11.32l40,40a8,8,0,0,0,11.32,0l40-40A8,8,0,0,0,237.66,122.34Zm-128,0-40-40a8,8,0,0,0-11.32,0l-40,40a8,8,0,0,0,0,11.32l40,40a8,8,0,0,0,11.32,0l40-40A8,8,0,0,0,109.66,122.34Z');
    const SWATCHES = svg('M240,155.91a16,16,0,0,0-1-5.22L219.94,98.48A16,16,0,0,0,199.49,89l-67.81,24.57,12.08-69A16,16,0,0,0,130.84,26L76.17,16.25a15.94,15.94,0,0,0-18.47,13l-25,143.12A43.82,43.82,0,0,0,75.78,224H224a16,16,0,0,0,16-16ZM76,196a16,16,0,1,1,16-16A16,16,0,0,1,76,196Zm42.72-8.38,9.78-55.92L204.92,104,224,156.11,116.78,195A44.89,44.89,0,0,0,118.72,187.62ZM224,208H127.74L224,173.11Z');

    const actions = [];
    for (const group of NAV) {
      for (const item of group.items) {
        const icon =
          ITEM_ICONS[item.title] ||
          (group.heading === 'Design' ? SWATCHES : group.components ? DIAMONDS_FOUR : ITEM_ICONS['Introduction']);
        actions.push({
          title: item.title,
          group: group.heading,
          href: item.href,
          isCurrent: Boolean(item.match && item.match === currentFile),
          icon,
        });
      }
    }

    const dialog = document.createElement('dialog');
    dialog.className = 'kp-spotlight';
    dialog.setAttribute('aria-label', 'Search documentation');
    dialog.innerHTML =
      '<div class="kp-spotlight-header">' +
        '<svg viewBox="0 0 256 256" fill="currentColor" aria-hidden="true"><path d="M229.66,218.34l-50.07-50.06a88.11,88.11,0,1,0-11.31,11.31l50.06,50.07a8,8,0,0,0,11.32-11.32ZM40,112a72,72,0,1,1,72,72A72.08,72.08,0,0,1,40,112Z"/></svg>' +
        '<input type="search" class="kp-spotlight-input" placeholder="Search documentation…" aria-label="Search documentation" autocomplete="off">' +
        '<kbd class="kp-spotlight-kbd">Esc</kbd>' +
      '</div>' +
      '<div class="kp-spotlight-body" role="listbox" aria-label="Search results"></div>' +
      '<div class="kp-spotlight-footer">' +
        '<span>↑↓ to navigate · ↵ to select</span>' +
        '<span role="status" aria-live="polite"></span>' +
      '</div>';
    document.body.append(dialog);

    const input = dialog.querySelector('.kp-spotlight-input');
    const body = dialog.querySelector('.kp-spotlight-body');
    const status = dialog.querySelector('[role=status]');

    let activeIdx = 0;
    let visible = [];

    const setActive = (nextIdx, scroll = false) => {
      activeIdx = nextIdx;
      body.querySelectorAll('.kp-spotlight-item').forEach(btn => {
        const isActive = Number(btn.dataset.idx) === activeIdx;
        btn.setAttribute('data-active', String(isActive));
        btn.setAttribute('aria-selected', String(isActive));
        if (isActive && scroll) btn.scrollIntoView({ block: 'nearest' });
      });
    };

    const selectActive = () => {
      const chosen = visible[activeIdx];
      if (!chosen) return;
      dialog.close();
      location.href = chosen.href;
    };

    const render = () => {
      const terms = input.value.trim().toLowerCase().split(/\s+/).filter(Boolean);
      visible = terms.length
        ? actions.filter(a => {
            const hay = `${a.title} ${a.group}`.toLowerCase();
            return terms.every(t => hay.includes(t));
          })
        : actions;

      if (activeIdx >= visible.length) activeIdx = 0;
      status.textContent = visible.length
        ? `${visible.length} ${visible.length === 1 ? 'result' : 'results'}`
        : 'No matching pages';

      if (!visible.length) {
        body.innerHTML = '<div class="kp-spotlight-empty">No matching documentation pages</div>';
        return;
      }

      const groups = new Map();
      visible.forEach((item, i) => {
        if (!groups.has(item.group)) groups.set(item.group, []);
        groups.get(item.group).push({ item, i });
      });

      const html = [];
      for (const [group, rows] of groups) {
        html.push(`<div class="kp-spotlight-group">${esc(group)}</div>`);
        for (const { item, i } of rows) {
          const isActive = i === activeIdx;
          html.push(
            `<button type="button" role="option" class="kp-spotlight-item" data-idx="${i}" data-active="${isActive}" aria-selected="${isActive}">` +
              `<span class="kp-spotlight-item-icon" aria-hidden="true">${item.icon}</span>` +
              `<span class="kp-spotlight-item-text"><strong>${esc(item.title)}</strong><small>${esc(item.group)}</small></span>` +
              `${item.isCurrent ? '<kbd class="kp-spotlight-kbd">Current</kbd>' : ''}` +
            `</button>`
          );
        }
      }
      body.innerHTML = html.join('');

      body.querySelectorAll('.kp-spotlight-item').forEach(btn => {
        btn.addEventListener('mouseenter', () => setActive(Number(btn.dataset.idx)));
        btn.addEventListener('click', () => {
          activeIdx = Number(btn.dataset.idx);
          selectActive();
        });
      });
    };

    const openSearch = () => {
      if (document.querySelector('dialog[open]')) return;
      input.value = '';
      activeIdx = 0;
      render();
      dialog.showModal();
      input.focus();
    };

    searchButton.hidden = false;
    searchButton.addEventListener('click', openSearch);
    input.addEventListener('input', () => {
      activeIdx = 0;
      render();
    });
    input.addEventListener('keydown', event => {
      if (event.key === 'ArrowDown') {
        event.preventDefault();
        if (visible.length) setActive((activeIdx + 1) % visible.length, true);
      } else if (event.key === 'ArrowUp') {
        event.preventDefault();
        if (visible.length) setActive((activeIdx - 1 + visible.length) % visible.length, true);
      } else if (event.key === 'Enter') {
        event.preventDefault();
        selectActive();
      }
    });
    dialog.addEventListener('click', event => {
      if (event.target === dialog) dialog.close();
    });
    document.addEventListener('keydown', event => {
      if (!(event.metaKey || event.ctrlKey) || event.key.toLowerCase() !== 'k') return;
      event.preventDefault();
      openSearch();
    });
  }

  // 4. Lightweight single-pass syntax highlighting (HTML, TS/TSX/JS, CSS).
  const highlightCode = (raw, lang) => {
    const escaped = esc(raw);
    if (/css/i.test(lang)) {
      return escaped.replace(
        /(\/\*[\s\S]*?\*\/)|('(?:\\.|[^'])*'|"(?:\\.|[^"])*")|([.#]?[a-zA-Z_-][\w-]*)(?=\s*:)|(\b\d+(?:\.\d+)?(?:px|rem|em|%|ms|s|deg|vw|vh|dvh)?\b)/g,
        (m, com, str, prop, num) => {
          if (com) return `<span class="docs-tok-com">${com}</span>`;
          if (str) return `<span class="docs-tok-str">${str}</span>`;
          if (prop) return `<span class="docs-tok-prop">${prop}</span>`;
          if (num) return `<span class="docs-tok-num">${num}</span>`;
          return m;
        }
      );
    }
    if (/(ts|tsx|js|jsx|bash|sh)/i.test(lang)) {
      return escaped.replace(
        /(\/\/[^\n]*|\/\*[\s\S]*?\*\/)|(`(?:\\.|[^`])*`|'(?:\\.|[^'])*'|"(?:\\.|[^"])*")|(\b(?:import|export|from|const|let|var|function|return|async|await|type|interface|new|if|else|for|of|true|false|null|undefined)\b)|(\b\d+(?:\.\d+)?\b)/g,
        (m, com, str, kw, num) => {
          if (com) return `<span class="docs-tok-com">${com}</span>`;
          if (str) return `<span class="docs-tok-str">${str}</span>`;
          if (kw) return `<span class="docs-tok-kw">${kw}</span>`;
          if (num) return `<span class="docs-tok-num">${num}</span>`;
          return m;
        }
      );
    }
    return escaped.replace(
      /(&lt;\/?)([\w-]+)([\s\S]*?)(\/?&gt;)/g,
      (_, open, tag, attrs, close) => {
        const hiAttrs = attrs.replace(
          /([\w:-]+)(=)(".*?"|'.*?')/g,
          '<span class="docs-tok-attr">$1</span><span class="docs-tok-punct">$2</span><span class="docs-tok-str">$3</span>'
        );
        return `<span class="docs-tok-punct">${open}</span><span class="docs-tok-tag">${tag}</span>${hiAttrs}<span class="docs-tok-punct">${close}</span>`;
      }
    );
  };
  document.querySelectorAll('.docs-code').forEach(wrap => {
    const code = wrap.querySelector('pre code');
    if (!code) return;
    const lang = wrap.querySelector('.docs-code-bar span')?.textContent || 'HTML';
    code.innerHTML = highlightCode(code.textContent, lang);
  });

  // 5. Copy buttons.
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
