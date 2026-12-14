/* Keyboard shortcuts: arrows move between expressions and cards, space flips, 1-9 answer */
addEventListener('keydown', (e) => {
  const k = e.key;
  if (e.target.closest('input,textarea,select') || e.metaKey || e.ctrlKey || e.altKey) return;
  if (k === ' ' && e.target.closest('button')) return;
  const tap = (q) => {
    const b = $(q);
    if (b && !b.disabled) {
      e.preventDefault();
      b.click();
    }
  };
  if ($('#sheet').classList.contains('open')) {
    if (k === 'ArrowLeft') tap('#sb [data-step="1"]');
    if (k === 'ArrowRight') tap('#sb [data-step="-1"]');
  } else if ($('#sw')) {
    if (k === ' ') tap('[data-flip]');
    if (k === 'ArrowRight') tap('[data-ans="1"]');
    if (k === 'ArrowLeft') tap('[data-ans="0"]');
  } else if (/^[1-9]$/.test(k)) {
    const o = document.querySelectorAll('.opt')[k - 1];
    o && o.click();
  }
});
