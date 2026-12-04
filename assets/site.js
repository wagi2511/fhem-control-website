// Only the visual theme is stored locally; no analytics or network requests.
const switcher = document.querySelector('#theme');
if (switcher) {
  let choice = 'auto';
  try { choice = localStorage.getItem('fhem-control-website-theme') || 'auto'; } catch { /* Storage may be disabled. */ }
  if (!['auto', 'light', 'dark'].includes(choice)) choice = 'auto';
  switcher.value = choice;
  if (choice !== 'auto') document.documentElement.dataset.theme = choice;
  switcher.addEventListener('change', () => {
    const next = switcher.value;
    if (next === 'auto') delete document.documentElement.dataset.theme;
    else document.documentElement.dataset.theme = next;
    try {
      if (next === 'auto') localStorage.removeItem('fhem-control-website-theme');
      else localStorage.setItem('fhem-control-website-theme', next);
    } catch { /* Theme still works for this visit. */ }
  });
}
