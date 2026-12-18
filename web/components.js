// Opt-in helpers for native markup. No automatic registration or network requests.
window.KraftPaperExamples = (() => {
  function chip(button) {
    button.addEventListener('click', () => {
      const next = button.getAttribute('aria-pressed') !== 'true';
      button.setAttribute('aria-pressed', String(next));
      const votes = button.querySelector('[data-votes]');
      if (votes) votes.textContent = Number(votes.textContent) + (next ? 1 : -1);
    });
  }
  function chipStates(board) {
    for (const size of ['medium', 'small']) {
      for (const selected of [false, true]) {
        const group = document.createElement('div');
        group.className = 'docs-chip-state-group';
        const title = document.createElement('h4');
        title.textContent = (size === 'medium' ? 'Medium' : 'Small') + (selected ? ' · Selected' : ' · Unselected');
        group.append(title);
        for (const state of ['default', 'hover', 'focus', 'drag', 'disabled']) {
          const example = document.createElement('div');
          example.className = 'docs-chip-state';
          const label = document.createElement('span');
          label.textContent = state === 'drag' ? 'Drag appearance' : state[0].toUpperCase() + state.slice(1);
          const chip = document.createElement('span');
          chip.className = 'kp-choice-chip';
          chip.dataset.size = size;
          chip.dataset.selected = String(selected);
          chip.dataset.visualState = state;
          chip.setAttribute('aria-hidden', 'true');
          const leading = document.createElement('span');
          leading.className = 'kp-chip-glyph';
          const count = document.createElement('span');
          count.className = 'kp-chip-count';
          count.textContent = selected ? '1' : '00';
          const trailing = document.createElement('span');
          trailing.className = 'kp-chip-glyph';
          trailing.dataset.glyph = 'close';
          chip.append(leading, 'Chip', count, trailing);
          example.append(label, chip);
          group.append(example);
        }
        board.append(group);
      }
    }
  }
  function tooltip(wrapper) {
    const reset = () => delete wrapper.dataset.dismissed;
    wrapper.addEventListener('pointerenter', reset);
    wrapper.addEventListener('focusin', reset);
    const escape = event => {
      if (event.key === 'Escape' && wrapper.matches(':hover,:focus-within'))
        wrapper.dataset.dismissed = '';
    };
    document.addEventListener('keydown', escape);
    return () => {
      document.removeEventListener('keydown', escape);
      wrapper.removeEventListener('pointerenter', reset);
      wrapper.removeEventListener('focusin', reset);
    };
  }
  function pagination(nav, onChange) {
    const buttons = [...nav.querySelectorAll('button')];
    const pages = buttons.slice(1,-1);
    let page = 0;
    function go(next) {
      if (next < 0 || next >= pages.length) return;
      page = next;
      const focused = document.activeElement;
      buttons[0].disabled = page === 0;
      buttons.at(-1).disabled = page === pages.length-1;
      pages.forEach((b,i) => i === page ? b.setAttribute('aria-current','page') : b.removeAttribute('aria-current'));
      if (buttons.includes(focused) && focused.disabled) pages[page].focus();
      onChange(page+1);
    }
    buttons.forEach((button,index) => button.addEventListener('click', () =>
      go(index === 0 ? page-1 : index === buttons.length-1 ? page+1 : index-1)));
    go(0);
  }
  function calendar(root, onSelect, initial = new Date()) {
    const grid = root.querySelector('[data-days]');
    const month = root.querySelector('[data-month]');
    const previous = root.querySelector('[data-previous]');
    const next = root.querySelector('[data-next]');
    const field = root.querySelector('[data-pending-date]');
    const cancel = root.querySelector('[data-cancel-date]');
    const confirm = root.querySelector('[data-set-date]');
    let cursor = new Date(initial.getFullYear(),initial.getMonth(),initial.getDate());
    let chosen;
    let committed;
    function shift(amount) {
      const day = cursor.getDate();
      cursor.setDate(1);
      cursor.setMonth(cursor.getMonth()+amount);
      cursor.setDate(Math.min(day,new Date(cursor.getFullYear(),cursor.getMonth()+1,0).getDate()));
    }
    function draw(focus) {
      const year = cursor.getFullYear(), m = cursor.getMonth();
      month.textContent = cursor.toLocaleDateString('en-US',{month:'short',year:'numeric'});
      if (field) field.value = chosen === undefined ? '' : new Date(chosen).toLocaleDateString('en-US');
      if (confirm) confirm.disabled = chosen === undefined;
      const count = new Date(year,m+1,0).getDate();
      grid.replaceChildren();
      for (let d=1; d<=count; d++) {
        const date = new Date(year,m,d);
        const button = document.createElement('button');
        button.type = 'button';
        button.textContent = d;
        button.tabIndex = cursor.getDate() === d ? 0 : -1;
        button.setAttribute('aria-label', date.toLocaleDateString('en-US',{dateStyle:'full'}));
        button.setAttribute('aria-pressed',String(chosen === date.getTime()));
        if (d === 1) button.style.gridColumnStart = date.getDay()+1;
        button.addEventListener('click', () => {
          cursor = date;
          chosen = date.getTime();
          draw(true);
          if (!confirm) onSelect(new Date(chosen));
        });
        grid.append(button);
      }
      if (focus) grid.children[cursor.getDate()-1].focus();
    }
    previous.onclick = () => { shift(-1); draw(false); };
    next.onclick = () => { shift(1); draw(false); };
    grid.addEventListener('keydown', e => {
      const delta = {ArrowLeft:-1,ArrowRight:1,ArrowUp:-7,ArrowDown:7,Home:-cursor.getDay(),End:6-cursor.getDay()};
      if (e.key === 'PageUp' || e.key === 'PageDown') shift(e.key === 'PageUp' ? -1 : 1);
      else if (Object.hasOwn(delta,e.key)) cursor.setDate(cursor.getDate()+delta[e.key]);
      else return;
      e.preventDefault();
      draw(true);
    });
    confirm?.addEventListener('click', () => {
      if (chosen === undefined) return;
      committed = chosen;
      onSelect(new Date(committed));
    });
    cancel?.addEventListener('click', () => {
      chosen = committed;
      cursor = new Date(committed ?? initial);
      draw(false);
    });
    draw(false);
  }
  function initSwitchers() {
    document.querySelectorAll('.kp-switcher').forEach(sw => {
      if (sw.hasAttribute('data-kp-sliding')) return;
      const thumb = document.createElement('span');
      thumb.className = 'kp-switcher-thumb';
      thumb.setAttribute('aria-hidden', 'true');
      sw.prepend(thumb);
      sw.setAttribute('data-kp-sliding', '');
      const sync = () => {
        const checked = sw.querySelector('input:checked');
        const label = checked?.closest('label');
        if (!label) return;
        thumb.style.width = `${label.offsetWidth}px`;
        thumb.style.transform = `translateX(${label.offsetLeft}px)`;
      };
      sync();
      sw.addEventListener('change', sync);
      window.addEventListener('resize', sync);
    });
  }
  function initTabs() {
    document.querySelectorAll('.kp-tabs').forEach(tablist => {
      const tabs = [...tablist.querySelectorAll('[role=tab]')];
      tabs.forEach(tab => {
        tab.addEventListener('click', () => {
          tabs.forEach(t => t.setAttribute('aria-selected', String(t === tab)));
        });
      });
    });
  }
  function initVoteNotes() {
    document.querySelectorAll('.kp-vote-controls').forEach(group => {
      const up = group.querySelector('[aria-label="Upvote"]');
      const down = group.querySelector('[aria-label="Downvote"]');
      const count = group.querySelector('span:not(.kp-vote-controls)');
      if (!up || !down || !count) return;
      let val = Number(count.textContent.trim()) || 0;
      rollingNumber(count, val);
      const sync = (delta, active) => {
        val += delta;
        rollingNumber(count, val);
        count.style.color = active === up ? '#2f9e44' : active === down ? '#e03131' : '';
      };
      up.addEventListener('click', () => {
        const wasUp = up.getAttribute('aria-pressed') === 'true';
        const wasDown = down.getAttribute('aria-pressed') === 'true';
        up.setAttribute('aria-pressed', String(!wasUp));
        down.setAttribute('aria-pressed', 'false');
        sync(wasUp ? -1 : wasDown ? 2 : 1, wasUp ? null : up);
      });
      down.addEventListener('click', () => {
        const wasDown = down.getAttribute('aria-pressed') === 'true';
        const wasUp = up.getAttribute('aria-pressed') === 'true';
        down.setAttribute('aria-pressed', String(!wasDown));
        up.setAttribute('aria-pressed', 'false');
        sync(wasDown ? 1 : wasUp ? -2 : -1, wasDown ? null : down);
      });
    });
  }
  function rollingNumber(el, nextValue, options = {}) {
    const { prefix = '', suffix = '', decimals = 0 } = options;
    const formatted = `${prefix}${Number(nextValue).toFixed(decimals)}${suffix}`;
    el.classList.add('kp-rolling-number');
    el.setAttribute('aria-label', formatted);
    const chars = [...formatted];
    if (el.dataset.kpRollingSig !== chars.map(c => (/\d/.test(c) ? 'd' : c)).join('')) {
      el.dataset.kpRollingSig = chars.map(c => (/\d/.test(c) ? 'd' : c)).join('');
      const frag = document.createDocumentFragment();
      for (const ch of chars) {
        if (/\d/.test(ch)) {
          const slot = document.createElement('span');
          slot.className = 'kp-rolling-digit';
          slot.setAttribute('aria-hidden', 'true');
          const strip = document.createElement('span');
          strip.className = 'kp-rolling-strip';
          for (let d = 0; d <= 9; d++) {
            const cell = document.createElement('span');
            cell.textContent = String(d);
            strip.append(cell);
          }
          slot.append(strip);
          frag.append(slot);
        } else {
          const sep = document.createElement('span');
          sep.className = 'kp-rolling-sep';
          sep.setAttribute('aria-hidden', 'true');
          sep.textContent = ch;
          frag.append(sep);
        }
      }
      el.replaceChildren(frag);
    }
    const strips = el.querySelectorAll('.kp-rolling-strip');
    let idx = 0;
    for (const ch of chars) {
      if (/\d/.test(ch)) {
        const strip = strips[idx++];
        if (strip) strip.style.setProperty('--kp-digit', ch);
      }
    }
  }
  function slideAction(el, options = {}) {
    const thumb = el.querySelector('.kp-slide-thumb');
    const title = el.querySelector('.kp-slide-copy strong');
    const subtitle = el.querySelector('.kp-slide-copy small');
    if (!thumb) return () => {};
    const {
      label = title?.textContent ?? 'Go online',
      hint = subtitle?.textContent ?? 'Slide to start accepting deliveries',
      completeLabel = 'Online',
      completeHint = 'Accepting deliveries',
      threshold = 0.82,
      onComplete,
      onReset,
    } = options;
    let dragging = false;
    let startX = 0;
    let currentX = 0;
    let complete = el.dataset.complete === 'true';

    const maxTravel = () => Math.max(0, el.clientWidth - thumb.offsetWidth - 14);
    const setProgress = x => {
      const max = maxTravel();
      const clamped = Math.max(0, Math.min(max, x));
      currentX = clamped;
      el.style.setProperty('--kp-slide-x', `${clamped}px`);
      el.style.setProperty('--kp-slide-progress', max ? String(clamped / max) : '0');
    };
    const finish = () => {
      complete = true;
      el.dataset.complete = 'true';
      setProgress(maxTravel());
      if (title) title.textContent = completeLabel;
      if (subtitle) subtitle.textContent = completeHint;
      onComplete?.();
    };
    const reset = () => {
      complete = false;
      delete el.dataset.complete;
      setProgress(0);
      if (title) title.textContent = label;
      if (subtitle) subtitle.textContent = hint;
      onReset?.();
    };

    const onDown = e => {
      if (complete) { reset(); return; }
      dragging = true;
      el.dataset.dragging = 'true';
      startX = e.clientX - currentX;
      thumb.setPointerCapture?.(e.pointerId);
    };
    const onMove = e => {
      if (!dragging) return;
      setProgress(e.clientX - startX);
    };
    const onUp = () => {
      if (!dragging) return;
      dragging = false;
      delete el.dataset.dragging;
      const max = maxTravel();
      if (max && currentX / max >= threshold) finish();
      else setProgress(0);
    };
    const onKey = e => {
      if (e.key === 'Enter' || e.key === ' ' || e.key === 'ArrowRight') {
        e.preventDefault();
        complete ? reset() : finish();
      } else if (e.key === 'ArrowLeft' && complete) {
        e.preventDefault();
        reset();
      }
    };
    const onResize = () => { if (complete) setProgress(maxTravel()); };

    thumb.addEventListener('pointerdown', onDown);
    thumb.addEventListener('pointermove', onMove);
    thumb.addEventListener('pointerup', onUp);
    thumb.addEventListener('pointercancel', onUp);
    thumb.addEventListener('keydown', onKey);
    window.addEventListener('resize', onResize);

    return () => {
      thumb.removeEventListener('pointerdown', onDown);
      thumb.removeEventListener('pointermove', onMove);
      thumb.removeEventListener('pointerup', onUp);
      thumb.removeEventListener('pointercancel', onUp);
      thumb.removeEventListener('keydown', onKey);
      window.removeEventListener('resize', onResize);
    };
  }
  function poptart(host, options = {}) {
    const {
      intent = 'info',
      message = '',
      actionLabel,
      onAction,
      dismissible = true,
      icon = 'info',
    } = options;
    const ICONS = {
      info: '<svg viewBox="0 0 256 256" fill="currentColor" aria-hidden="true"><path d="M128,24A104,104,0,1,0,232,128,104.11,104.11,0,0,0,128,24Zm0,192a88,88,0,1,1,88-88A88.1,88.1,0,0,1,128,216Zm16-40a8,8,0,0,1-8,8,16,16,0,0,1-16-16V128a8,8,0,0,1,0-16,16,16,0,0,1,16,16v40A8,8,0,0,1,144,176ZM112,84a12,12,0,1,1,12,12A12,12,0,0,1,112,84Z"/></svg>',
      copy: '<svg viewBox="0 0 256 256" fill="currentColor" aria-hidden="true"><path d="M216,32H88a8,8,0,0,0-8,8V80H40a8,8,0,0,0-8,8V216a8,8,0,0,0,8,8H168a8,8,0,0,0,8-8V176h40a8,8,0,0,0,8-8V40A8,8,0,0,0,216,32ZM160,208H48V96H160Zm48-48H176V88a8,8,0,0,0-8-8H96V48H208Z"/></svg>',
      spinner: '<svg viewBox="0 0 256 256" fill="currentColor" aria-hidden="true"><path d="M136,32V64a8,8,0,0,1-16,0V32a8,8,0,0,1,16,0Zm37.25,58.75a8,8,0,0,0,5.66-2.35l22.63-22.62a8,8,0,0,0-11.32-11.32L167.6,77.09a8,8,0,0,0,5.65,13.66ZM224,120H192a8,8,0,0,0,0,16h32a8,8,0,0,0,0-16Zm-45.09,47.6a8,8,0,0,0-11.31,11.31l22.62,22.63a8,8,0,0,0,11.32-11.32ZM128,184a8,8,0,0,0-8,8v32a8,8,0,0,0,16,0V192A8,8,0,0,0,128,184ZM77.09,167.6,54.46,190.22a8,8,0,0,0,11.32,11.32L88.4,178.91A8,8,0,0,0,77.09,167.6ZM72,128a8,8,0,0,0-8-8H32a8,8,0,0,0,0,16H64A8,8,0,0,0,72,128ZM65.78,54.46A8,8,0,0,0,54.46,65.78L77.09,88.4A8,8,0,0,0,88.4,77.09Z"/></svg>',
    };
    const el = document.createElement('div');
    el.className = 'kp-poptart';
    el.dataset.intent = intent;
    el.setAttribute('role', 'status');
    const iconEl = document.createElement('span');
    iconEl.className = 'kp-poptart-icon';
    if (icon === 'spinner') iconEl.dataset.spin = 'true';
    iconEl.innerHTML = ICONS[icon] ?? ICONS.info;
    const msgEl = document.createElement('span');
    msgEl.className = 'kp-poptart-message';
    msgEl.textContent = message;
    el.append(iconEl, msgEl);
    if (actionLabel || dismissible) {
      const actions = document.createElement('span');
      actions.className = 'kp-poptart-actions';
      if (actionLabel) {
        const btn = document.createElement('button');
        btn.type = 'button';
        btn.className = 'kp-poptart-btn';
        btn.textContent = actionLabel;
        btn.addEventListener('click', () => onAction?.(el));
        actions.append(btn);
      }
      if (dismissible) {
        const close = document.createElement('button');
        close.type = 'button';
        close.className = 'kp-poptart-close';
        close.setAttribute('aria-label', 'Dismiss');
        close.innerHTML = '<svg viewBox="0 0 256 256" fill="currentColor" aria-hidden="true"><path d="M205.66,194.34a8,8,0,0,1-11.32,11.32L128,139.31,61.66,205.66a8,8,0,0,1-11.32-11.32L116.69,128,50.34,61.66A8,8,0,0,1,61.66,50.34L128,116.69l66.34-66.35a8,8,0,0,1,11.32,11.32L139.31,128Z"/></svg>';
        close.addEventListener('click', () => el.remove());
        actions.append(close);
      }
      el.append(actions);
    }
    host.append(el);
    return el;
  }
  function expiringButton(button, options = {}) {
    const { durationMs = 10000, onExpire } = options;
    let raf = 0;
    let startTime = 0;
    let active = false;

    const tick = now => {
      if (!active) return;
      const elapsed = now - startTime;
      const remaining = Math.max(0, 1 - elapsed / durationMs);
      button.style.setProperty('--kp-exp-progress', remaining.toFixed(4));
      if (remaining > 0) {
        raf = requestAnimationFrame(tick);
      } else {
        active = false;
        button.disabled = true;
        onExpire?.();
      }
    };

    const start = () => {
      cancelAnimationFrame(raf);
      button.disabled = false;
      active = true;
      startTime = performance.now();
      button.style.setProperty('--kp-exp-progress', '1');
      raf = requestAnimationFrame(tick);
    };

    const stop = () => {
      active = false;
      cancelAnimationFrame(raf);
    };

    start();
    return { start, stop };
  }
  function multiselect(root, config = {}) {
    const {
      options = [],
      selected = [],
      placeholder = 'Select options…',
      searchable = true,
      onChange,
    } = config;
    const trigger = root.querySelector('.kp-multiselect-trigger');
    const menu = root.querySelector('.kp-multiselect-menu');
    const list = root.querySelector('.kp-multiselect-list');
    const search = root.querySelector('.kp-multiselect-search');
    const pills = root.querySelector('.kp-multiselect-values');
    if (!trigger || !menu || !list || !pills) return () => {};

    let values = new Set(selected);
    let query = '';
    const closeSvg = '<svg viewBox="0 0 256 256" fill="currentColor" aria-hidden="true"><path d="M205.66,194.34a8,8,0,0,1-11.32,11.32L128,139.31,61.66,205.66a8,8,0,0,1-11.32-11.32L116.69,128,50.34,61.66A8,8,0,0,1,61.66,50.34L128,116.69l66.34-66.35a8,8,0,0,1,11.32,11.32L139.31,128Z"/></svg>';

    const setOpen = open => {
      root.dataset.open = open ? 'true' : 'false';
      menu.hidden = !open;
      trigger.setAttribute('aria-expanded', String(open));
      if (open && searchable && search) search.focus();
    };

    const render = () => {
      const selectedItems = options.filter(o => values.has(o.value));
      if (selectedItems.length === 0) {
        pills.innerHTML = `<span class="kp-multiselect-placeholder">${placeholder}</span>`;
      } else {
        pills.innerHTML = selectedItems.map(o =>
          `<span class="kp-multiselect-pill"><span>${o.label}</span><button type="button" data-remove="${o.value}" aria-label="Remove ${o.label}">${closeSvg}</button></span>`
        ).join('');
      }
      pills.querySelectorAll('[data-remove]').forEach(btn => {
        btn.addEventListener('click', e => {
          e.stopPropagation();
          values.delete(btn.dataset.remove);
          render();
          onChange?.([...values]);
        });
      });

      const q = query.trim().toLowerCase();
      const filtered = q ? options.filter(o => o.label.toLowerCase().includes(q)) : options;
      if (filtered.length === 0) {
        list.innerHTML = '<div class="kp-multiselect-empty">No matching options</div>';
      } else {
        list.innerHTML = filtered.map(o => {
          const isSel = values.has(o.value);
          return `<button type="button" role="option" aria-selected="${isSel}" class="kp-multiselect-option" data-value="${o.value}"><span class="kp-multiselect-box" aria-hidden="true"></span><span>${o.label}</span></button>`;
        }).join('');
      }
      list.querySelectorAll('.kp-multiselect-option').forEach(btn => {
        btn.addEventListener('click', () => {
          const val = btn.dataset.value;
          if (values.has(val)) values.delete(val);
          else values.add(val);
          render();
          onChange?.([...values]);
        });
      });
    };

    const onTriggerClick = () => setOpen(menu.hidden);
    const onSearch = e => { query = e.target.value; render(); };
    const onDocClick = e => { if (!root.contains(e.target)) setOpen(false); };
    const onKey = e => { if (e.key === 'Escape') { setOpen(false); trigger.focus(); } };

    trigger.addEventListener('click', onTriggerClick);
    search?.addEventListener('input', onSearch);
    document.addEventListener('click', onDocClick);
    root.addEventListener('keydown', onKey);
    render();

    return () => {
      trigger.removeEventListener('click', onTriggerClick);
      search?.removeEventListener('input', onSearch);
      document.removeEventListener('click', onDocClick);
      root.removeEventListener('keydown', onKey);
    };
  }
  function spotlight(dialog, config = {}) {
    const { actions = [], onSelect } = config;
    const input = dialog.querySelector('.kp-spotlight-input');
    const body = dialog.querySelector('.kp-spotlight-body');
    if (!input || !body) return { open: () => {}, close: () => {} };

    let query = '';
    let activeIdx = 0;
    let visible = [];

    const render = () => {
      const q = query.trim().toLowerCase();
      visible = q
        ? actions.filter(a =>
            `${a.title} ${a.description ?? ''} ${a.group ?? ''}`.toLowerCase().includes(q)
          )
        : actions;
      if (activeIdx >= visible.length) activeIdx = 0;
      if (visible.length === 0) {
        body.innerHTML = '<div class="kp-spotlight-empty">No matching actions</div>';
        return;
      }
      const groups = new Map();
      visible.forEach((item, i) => {
        const g = item.group || 'Actions';
        if (!groups.has(g)) groups.set(g, []);
        groups.get(g).push({ item, i });
      });
      const html = [];
      for (const [g, rows] of groups) {
        html.push(`<div class="kp-spotlight-group">${g}</div>`);
        for (const { item, i } of rows) {
          html.push(
            `<button type="button" class="kp-spotlight-item" data-idx="${i}" data-active="${i === activeIdx}">` +
            `<span class="kp-spotlight-item-icon" aria-hidden="true">${item.icon || '→'}</span>` +
            `<span class="kp-spotlight-item-text"><strong>${item.title}</strong>${item.description ? `<small>${item.description}</small>` : ''}</span>` +
            `${item.shortcut ? `<kbd class="kp-spotlight-kbd">${item.shortcut}</kbd>` : ''}` +
            `</button>`
          );
        }
      }
      body.innerHTML = html.join('');
      body.querySelectorAll('.kp-spotlight-item').forEach(btn => {
        btn.addEventListener('mouseenter', () => {
          activeIdx = Number(btn.dataset.idx);
          body.querySelectorAll('.kp-spotlight-item').forEach(b =>
            b.setAttribute('data-active', String(Number(b.dataset.idx) === activeIdx))
          );
        });
        btn.addEventListener('click', () => {
          const chosen = visible[Number(btn.dataset.idx)];
          dialog.close();
          if (chosen) {
            chosen.onTrigger?.();
            onSelect?.(chosen);
          }
        });
      });
    };

    const open = () => {
      query = '';
      input.value = '';
      activeIdx = 0;
      render();
      if (!dialog.open) dialog.showModal();
      input.focus();
    };
    const close = () => { if (dialog.open) dialog.close(); };

    input.addEventListener('input', e => { query = e.target.value; activeIdx = 0; render(); });
    input.addEventListener('keydown', e => {
      if (!visible.length) return;
      if (e.key === 'ArrowDown') { e.preventDefault(); activeIdx = (activeIdx + 1) % visible.length; render(); }
      else if (e.key === 'ArrowUp') { e.preventDefault(); activeIdx = (activeIdx - 1 + visible.length) % visible.length; render(); }
      else if (e.key === 'Enter') {
        e.preventDefault();
        const chosen = visible[activeIdx];
        close();
        if (chosen) {
          chosen.onTrigger?.();
          onSelect?.(chosen);
        }
      }
    });
    dialog.addEventListener('click', e => { if (e.target === dialog) close(); });

    return { open, close };
  }
  function otp(root, config = {}) {
    const { onChange, onComplete } = config;
    const cells = [...root.querySelectorAll('.kp-otp-cell')];
    const getCode = () => cells.map(c => c.value).join('');
    const emit = () => {
      const code = getCode();
      cells.forEach(c => {
        if (c.value) c.dataset.filled = 'true';
        else delete c.dataset.filled;
      });
      const complete = cells.length > 0 && code.length === cells.length;
      if (complete && root.dataset.invalid !== 'true') root.dataset.complete = 'true';
      else delete root.dataset.complete;
      onChange?.(code);
      if (complete) onComplete?.(code);
    };

    cells.forEach((cell, i) => {
      cell.addEventListener('input', e => {
        delete root.dataset.invalid;
        const digit = e.target.value.replace(/\D/g, '').slice(-1);
        cell.value = digit;
        if (digit && i < cells.length - 1) cells[i + 1].focus();
        emit();
      });
      cell.addEventListener('keydown', e => {
        if (e.key === 'Backspace' && !cell.value && i > 0) {
          cells[i - 1].value = '';
          cells[i - 1].focus();
          emit();
        } else if (e.key === 'ArrowLeft' && i > 0) {
          e.preventDefault();
          cells[i - 1].focus();
        } else if (e.key === 'ArrowRight' && i < cells.length - 1) {
          e.preventDefault();
          cells[i + 1].focus();
        }
      });
      cell.addEventListener('paste', e => {
        e.preventDefault();
        delete root.dataset.invalid;
        const digits = (e.clipboardData?.getData('text') ?? '').replace(/\D/g, '').slice(0, cells.length);
        [...digits].forEach((d, idx) => { if (cells[idx]) cells[idx].value = d; });
        const nextIdx = Math.min(digits.length, cells.length - 1);
        cells[nextIdx]?.focus();
        emit();
      });
    });

    return {
      clear: () => {
        delete root.dataset.invalid;
        delete root.dataset.complete;
        cells.forEach(c => { c.value = ''; delete c.dataset.filled; });
        cells[0]?.focus();
        onChange?.('');
      },
      getCode,
    };
  }
  function mapPolygon(root, config = {}) {
    const svg = root.querySelector('.kp-map-svg');
    const delBtn = root.querySelector('.kp-map-delete');
    const hint = root.querySelector('.kp-map-hint');
    const hintClose = root.querySelector('.kp-map-hint-close');
    const btnHome = root.querySelector('[data-tool="home"]');
    const btnDraw = root.querySelector('[data-tool="draw"]');
    const btnClear = root.querySelector('[data-tool="clear"]');
    const btnLock = root.querySelector('[data-tool="lock"]');
    if (!svg) return;

    const initial = (config.points ?? [
      [148, 122], [352, 122], [352, 262], [148, 262],
    ]).map(p => [...p]);
    let points = initial.map(p => [...p]);
    let locked = false;
    let drawMode = true;
    let dragIdx = -1;

    const NS = 'http://www.w3.org/2000/svg';
    const render = () => {
      svg.replaceChildren();
      if (points.length >= 2) {
        const poly = document.createElementNS(NS, 'polygon');
        poly.setAttribute('class', 'kp-map-poly');
        poly.setAttribute('points', points.map(p => p.join(',')).join(' '));
        svg.append(poly);
      }
      points.forEach((p, idx) => {
        const c = document.createElementNS(NS, 'circle');
        c.setAttribute('class', 'kp-map-vertex');
        c.setAttribute('cx', String(p[0]));
        c.setAttribute('cy', String(p[1]));
        c.setAttribute('r', '7');
        c.dataset.idx = String(idx);
        c.addEventListener('pointerdown', e => {
          if (locked) return;
          e.stopPropagation();
          dragIdx = idx;
          c.setPointerCapture?.(e.pointerId);
        });
        svg.append(c);
      });
      if (delBtn) {
        if (points.length >= 3 && !locked) {
          const cx = points.reduce((s, p) => s + p[0], 0) / points.length;
          const cy = points.reduce((s, p) => s + p[1], 0) / points.length;
          delBtn.style.left = `${(cx / 520) * 100}%`;
          delBtn.style.top = `${(cy / 400) * 100}%`;
          delBtn.hidden = false;
        } else {
          delBtn.hidden = true;
        }
      }
      config.onChange?.(points.map(p => [...p]));
    };

    const toSvg = e => {
      const r = svg.getBoundingClientRect();
      return [
        Math.round(((e.clientX - r.left) / r.width) * 520),
        Math.round(((e.clientY - r.top) / r.height) * 400),
      ];
    };

    svg.addEventListener('pointermove', e => {
      if (dragIdx < 0 || locked) return;
      points[dragIdx] = toSvg(e);
      render();
    });
    const endDrag = () => { dragIdx = -1; };
    svg.addEventListener('pointerup', endDrag);
    svg.addEventListener('pointercancel', endDrag);
    svg.addEventListener('click', e => {
      if (locked || !drawMode || e.target.classList?.contains('kp-map-vertex')) return;
      points.push(toSvg(e));
      render();
    });

    delBtn?.addEventListener('click', () => { points = []; render(); });
    btnClear?.addEventListener('click', () => { points = []; render(); });
    btnHome?.addEventListener('click', () => { points = initial.map(p => [...p]); render(); });
    btnDraw?.addEventListener('click', () => {
      drawMode = !drawMode;
      btnDraw.setAttribute('aria-pressed', String(drawMode));
    });
    btnLock?.addEventListener('click', () => {
      locked = !locked;
      root.dataset.locked = String(locked);
      btnLock.setAttribute('aria-pressed', String(locked));
      render();
    });
    hintClose?.addEventListener('click', () => { if (hint) hint.hidden = true; });

    render();
  }
  if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', () => { initSwitchers(); initTabs(); initVoteNotes(); });
  } else {
    initSwitchers();
    initTabs();
    initVoteNotes();
  }
  return {chip,chipStates,tooltip,pagination,calendar,rollingNumber,slideAction,poptart,expiringButton,multiselect,spotlight,otp,mapPolygon};
})();
