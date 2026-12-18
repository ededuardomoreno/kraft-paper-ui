// Internal browser helpers. The host supplies copy, operations and form ownership.
window.KraftPaper = (() => {
  function bindGroup(parent, children) {
    const items = Array.from(children);
    const eligible = () => items.filter(item => !item.matches(':disabled'));
    function sync() {
      const active = eligible();
      const count = active.filter(item => item.checked).length;
      parent.disabled = !active.length;
      parent.checked = count > 0 && count === active.length;
      parent.indeterminate = count > 0 && count < active.length;
    }
    function select() {
      for (const item of eligible()) item.checked = parent.checked;
      sync();
    }
    const reset = () => queueMicrotask(sync);
    const form = parent.form;
    form?.addEventListener('reset', reset);
    parent.addEventListener('change', select);
    items.forEach(item => item.addEventListener('change', sync));
    sync();
    return {sync, destroy() {
      form?.removeEventListener('reset', reset);
      parent.removeEventListener('change', select);
      items.forEach(item => item.removeEventListener('change', sync));
    }};
  }

  function action(button, status, operation, messages, validate = () => true) {
    if (button.hasAttribute('data-icon') && !button.getAttribute('aria-label')?.trim())
      throw new Error('Supply a localized icon action name');
    const submit = button.type === 'submit';
    const target = submit ? button.form : button;
    const event = submit ? 'submit' : 'click';
    let current;
    function cancel() {
      if (!current) return;
      const previous = current;
      current = undefined;
      button.removeAttribute('aria-disabled');
      status.textContent = '';
      previous.abort();
    }
    async function run(e) {
      if (submit && e.submitter && e.submitter !== button) return;
      e.preventDefault();
      if (current || button.matches(':disabled,[aria-disabled=true]')) return;
      if (!validate()) return;
      const request = current = new AbortController();
      button.setAttribute('aria-disabled', 'true');
      status.textContent = messages.pending;
      try {
        const result = await operation(request.signal);
        if (current === request) status.textContent = result ?? messages.success;
      } catch {
        if (current === request) status.textContent = messages.failure;
      } finally {
        if (current === request) {
          current = undefined;
          button.removeAttribute('aria-disabled');
        }
      }
    }
    target.addEventListener(event, run);
    return {cancel, destroy() { target.removeEventListener(event, run); cancel(); }};
  }

  function validation(input, error, status) {
    const hint = input.getAttribute('aria-describedby') || '';
    let version = 0;
    function show(message = '', focus = false) {
      error.textContent = message;
      error.hidden = !message;
      input.setAttribute('aria-describedby', [hint, message && error.id].filter(Boolean).join(' '));
      if (message) input.setAttribute('aria-invalid','true');
      else input.removeAttribute('aria-invalid');
      if (message && focus) {
        if (document.activeElement === input) status.textContent = message;
        else input.focus();
      }
    }
    function clear() {
      version++;
      if (status.textContent === error.textContent) status.textContent = '';
      show();
    }
    async function check(validate, focus = false) {
      const ticket = ++version;
      const value = input.value;
      const message = await validate(value);
      if (ticket !== version || value !== input.value) return false;
      show(message, focus);
      return !message;
    }
    input.addEventListener('input', clear);
    input.form?.addEventListener('reset', clear);
    return {check, clear, report(message, focus) { version++; show(message, focus); }, destroy() {
      input.removeEventListener('input', clear);
      input.form?.removeEventListener('reset', clear);
    }};
  }
  return {action, bindGroup, validation};
})();
