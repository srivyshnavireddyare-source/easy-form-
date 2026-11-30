// EasyForm look: header bar, language grid, icon-free labels, print footer.
// It only changes how the page looks. The voice logic in index.html is untouched.
(function () {
  const EMOJI = /[\u{1F000}-\u{1FFFF}\u{2190}-\u{21FF}\u{2600}-\u{27BF}\u{2B00}-\u{2BFF}\uFE0F]/gu;
  const strip = node => {
    if (node.nodeType === 3) {
      const clean = node.data.replace(EMOJI, '');
      if (clean !== node.data) node.data = clean.trim();
    } else if (node.nodeName !== 'SCRIPT' && node.nodeName !== 'STYLE') {
      node.childNodes.forEach(strip);
    }
  };

  // Header bar: wordmark on the left, text size and contrast controls on the right
  const h1 = document.querySelector('h1'), tools = document.querySelector('.tools');
  const hd = document.createElement('header');
  hd.className = 'hd noprint';
  h1.textContent = 'EasyForm';
  document.body.prepend(hd);
  hd.append(h1, tools);
  document.getElementById('contrast').innerHTML =
    '<svg width="20" height="20" viewBox="0 0 20 20" aria-hidden="true"><circle cx="10" cy="10" r="8" fill="none" stroke="currentColor" stroke-width="2"/><path d="M10 2a8 8 0 0 1 0 16z" fill="currentColor"/></svg>';

  // Language buttons in a two-column grid, with the English name under each
  const NAMES = {te: 'Telugu', hi: 'Hindi', en: 'English', mr: 'Marathi', ta: 'Tamil', kn: 'Kannada', ml: 'Malayalam', bn: 'Bengali'};
  const btns = [...document.querySelectorAll('[data-lang]')];
  const grid = document.createElement('div');
  grid.className = 'langgrid';
  btns[0].before(grid);
  btns.forEach(b => {
    b.innerHTML = '<b>' + b.textContent + '</b><i>' + NAMES[b.dataset.lang] + '</i>';
    grid.append(b);
  });

  // Footer that only appears on the printed form
  const foot = document.createElement('div');
  foot.className = 'pfoot';
  foot.innerHTML = '<p class="pd"></p><div class="sig">Signature / Thumb impression</div><p>Filled using EasyForm and checked by the applicant by voice.</p>';
  document.getElementById('review').append(foot);
  addEventListener('beforeprint', () => {
    foot.querySelector('.pd').textContent = 'Date: ' + new Date().toLocaleDateString('en-IN');
  });

  // Remove emoji from every label now and whenever the app changes a label
  strip(document.body);
  new MutationObserver(list => list.forEach(m => {
    if (m.type === 'characterData') strip(m.target); else m.addedNodes.forEach(strip);
  })).observe(document.body, {childList: true, characterData: true, subtree: true});
})();
