const teaser = document.querySelector('#teaser');
if (!window.matchMedia('(prefers-reduced-motion: reduce)').matches) {
  teaser.play().catch(() => {}); // Native controls remain available if autoplay is blocked.
}

const comparison = document.querySelector('#comparison');
const datasets = document.querySelectorAll('.datasets a');
for (const link of datasets) {
  link.addEventListener('click', event => {
    if (event.ctrlKey || event.metaKey || event.shiftKey || event.altKey) return;
    event.preventDefault();
    for (const item of datasets) item.removeAttribute('aria-current');
    link.setAttribute('aria-current', 'true');
    comparison.setAttribute('aria-label', link.textContent + ' method comparison');
    comparison.poster = link.dataset.poster;
    comparison.src = link.href;
    comparison.play().catch(() => {});
  });
}
comparison.addEventListener('loadedmetadata', () => {
  comparison.playbackRate = comparison.src.endsWith('case_video_2.mp4') ? 0.4 : 1;
});

const copy = document.querySelector('#copy');
if (navigator.clipboard) {
  copy.hidden = false;
  copy.addEventListener('click', async () => {
    const code = document.querySelector('#BibTeX code');
    try {
      await navigator.clipboard.writeText(code.textContent);
      copy.textContent = 'Copied';
    } catch {
      window.getSelection().selectAllChildren(code);
      copy.textContent = 'Text selected';
    }
    setTimeout(() => { copy.textContent = 'Copy BibTeX'; }, 2000);
  });
}
