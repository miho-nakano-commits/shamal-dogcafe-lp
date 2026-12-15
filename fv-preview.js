const status = document.querySelector('.preview-status');
const samples = document.querySelectorAll('.preview-sample');

async function showPreviews() {
  const response = await fetch('index.html');
  if (!response.ok) throw new Error('Could not load the landing page');

  const page = new DOMParser().parseFromString(await response.text(), 'text/html');
  const source = page.querySelector('.hero');
  if (!source) throw new Error('Could not find the first view');

  for (const sample of samples) {
    const variant = sample.dataset.variant;
    const hero = source.cloneNode(true);
    const headline = hero.querySelector('h1');
    const accent = headline.querySelector('strong');
    const [word, particle] = accent.textContent.split(/(?=と、$)/u);

    hero.dataset.fvVariant = variant;
    headline.id = `preview-title-${variant}`;
    hero.setAttribute('aria-labelledby', headline.id);
    const wordSpan = document.createElement('span');
    wordSpan.className = 'fv-title__word';
    wordSpan.textContent = word;
    const particleSpan = document.createElement('span');
    particleSpan.className = 'fv-title__particle';
    particleSpan.textContent = particle || '';
    accent.replaceChildren(wordSpan, particleSpan);

    const service = hero.querySelector('.hero__service');
    const split = service.textContent.lastIndexOf(' ');
    if (split !== -1) {
      const type = service.textContent.slice(0, split + 1);
      const brand = document.createElement('strong');
      brand.textContent = service.textContent.slice(split + 1);
      service.replaceChildren(type, brand);
    }
    sample.replaceChildren(hero);
  }
  status.hidden = true;
}

showPreviews().catch(() => {
  status.textContent = 'プレビューを読み込めませんでした。ページを再読み込みしてください。';
});
