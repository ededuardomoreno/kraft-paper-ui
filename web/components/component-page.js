(() => {
  const $ = (selector, root = document) => root.querySelector(selector);
  const ui = window.KraftPaperExamples;
  document.querySelectorAll('.kp-choice-chip[aria-pressed]').forEach(ui.chip);
  const tip = $('.kp-tip'); if (tip) ui.tooltip(tip);
  const calendar = $('.kp-calendar');
  if (calendar) ui.calendar(calendar, date => $('[data-date-status]').textContent = 'Pickup date: ' + date.toLocaleDateString('en-US', {dateStyle:'full'}));
  const pages = $('.kp-pages');
  if (pages) ui.pagination(pages, n => $('[data-page-status]').textContent = `Showing ${10*n-9}–${10*n} of 30`);
  $('[data-demo-action]')?.addEventListener('click', () => $('[data-demo-status]').textContent = 'Action selected.');
  $('textarea')?.addEventListener('input', event => { const output = $('[data-char-count]'); if (output) output.textContent = `${event.target.value.length} / 240 characters`; });
  for (const trigger of document.querySelectorAll('.kp-drop-trigger')) trigger.addEventListener('click', () => {
    const open = trigger.getAttribute('aria-expanded') === 'true';
    const detail = document.getElementById(trigger.getAttribute('aria-controls'));
    detail.hidden = open; trigger.setAttribute('aria-expanded', String(!open));
  });
  const dialog = $('dialog.kp-dialog'), openDialog = $('[data-open-dialog]');
  if (dialog && openDialog) {
    openDialog.addEventListener('click', () => dialog.showModal());
    dialog.addEventListener('close', () => { if (dialog.returnValue === 'confirm') $('.kp-toast').textContent = 'Pickup confirmed in the demo.'; });
  }
  const popover = $('#gas-popover'), trigger = $('#show-gas-popover');
  function placePopover() {
    if (!popover?.matches(':popover-open') || !trigger) return;
    const anchor = trigger.getBoundingClientRect(), box = popover.getBoundingClientRect(), margin = 16, gap = 18;
    const left = Math.max(margin, Math.min(anchor.left - 24, innerWidth - box.width - margin));
    let top = anchor.top - box.height - gap, placement = 'top';
    if (top < margin) { top = Math.min(anchor.bottom + gap, innerHeight - box.height - margin); placement = 'bottom'; }
    popover.dataset.placement = placement; popover.style.left = `${left}px`; popover.style.top = `${top}px`;
  }
  popover?.addEventListener('toggle', event => { if (event.newState === 'open') requestAnimationFrame(placePopover); });
  addEventListener('resize', placePopover); addEventListener('scroll', placePopover, {passive:true});
})();
