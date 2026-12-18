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
      const sync = (delta, active) => {
        count.textContent = Number(count.textContent) + delta;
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
  if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', () => { initSwitchers(); initTabs(); initVoteNotes(); });
  } else {
    initSwitchers();
    initTabs();
    initVoteNotes();
  }
  return {chip,chipStates,tooltip,pagination,calendar};
})();
