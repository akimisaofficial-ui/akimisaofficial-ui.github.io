const languages = document.querySelectorAll('.language button');
const labels = Array.from(document.querySelectorAll('[data-en]'), item => {
  const attribute = item.matches('meta') ? 'content' : item.matches('img') ? 'alt' : 'aria-label';
  const ru = item.getAttribute(attribute);
  return lang => item.setAttribute(attribute, lang === 'ru' ? ru : item.dataset.en);
});

for (const button of languages) {
  button.onclick = () => {
    const lang = button.value;
    document.documentElement.lang = lang;
    document.title = lang === 'ru' ? 'Akimisa — разработчик Aoi Studio' : 'Akimisa — Aoi Studio developer';
    for (const option of languages) option.setAttribute('aria-pressed', option === button);
    for (const translate of labels) translate(lang);
  };
}
document.querySelector('.language').hidden = false;

const slides = document.querySelectorAll('.stage a');
const captions = document.querySelectorAll('#screens figcaption div > span');
const controls = document.querySelector('.controls');
let current = 0;

function showSlide(index) {
  current = (index + slides.length) % slides.length;
  slides.forEach((slide, i) => {
    slide.hidden = captions[i].hidden = i !== current;
  });
}

controls.firstElementChild.onclick = () => showSlide(current - 1);
controls.lastElementChild.onclick = () => showSlide(current + 1);
document.querySelector('.stage').classList.add('active');
showSlide(0);
controls.hidden = false;
