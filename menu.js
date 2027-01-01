// Edit the text for each section here.
const pages = {
  home: {
    text: 'Notes on food, travel and music from my life in Tokyo.',
    action: 'Visit the Café', next: 'cafe'
  },
  cafe: {
    title: 'Creamy Dream Sweatshirt',
    text: 'A warm beige crewneck featuring a watercolor caramel pudding with whipped cream and a cherry.',
    action: 'Visit the Reading Room', next: 'reading'
  },
  reading: {
    text: 'Two books I’ve published, alongside notes on making a home and living in Tokyo.',
    action: 'Read the Travel Journal', next: 'travel'
  },
  travel: {
    text: 'Follow Nanaibashi Street to Inokashira Park. In winter, the afternoon sun filters through the branches onto the pond.',
    action: 'Visit the Music Room', next: 'music'
  },
  music: {
    text: 'From Chopin’s nocturnes on piano to singing with my guitar, these are my notes on practicing and playing with friends in Tokyo.',
    action: 'Back to Home', next: 'home'
  }
};

const toggle = document.querySelector('#toggle');
const drawer = document.querySelector('#drawer');
const mobileNav = document.querySelector('#links').cloneNode(true);
mobileNav.removeAttribute('id');
document.querySelector('#mobileLinks').append(mobileNav);

toggle.addEventListener('click', () => {
  drawer.showModal();
  toggle.setAttribute('aria-expanded', 'true');
});
drawer.addEventListener('close', () => toggle.setAttribute('aria-expanded', 'false'));
drawer.addEventListener('click', event => {
  const outside = event.clientX < drawer.getBoundingClientRect().left;
  if (outside || event.target.closest('a')) drawer.close();
});
matchMedia('(max-width: 60rem)').addEventListener('change', () => drawer.close());

const heroImage = document.querySelector('main > img');
const lookbook = document.querySelector('.lookbook');
const readingblock = document.querySelector('.readingblock');
const shopImage = {
  src: heroImage.getAttribute('src'),
  alt: heroImage.alt,
  width: Number(heroImage.getAttribute('width')),
  height: Number(heroImage.getAttribute('height'))
};
const cafeImage = {
  src: 'creamy-dream.webp',
  alt: 'Beige Creamy Dream sweatshirt with a watercolor pudding print',
  width: 1400,
  height: 788
};

function renderPage() {
  const key = location.hash.slice(1);
  const current = Object.hasOwn(pages, key) ? key : 'home';
  const page = pages[current];
  const label = document.querySelector('#links a[href="#' + current + '"]').textContent;
  document.querySelectorAll('nav a').forEach(link => {
    if (link.hash === '#' + current) link.setAttribute('aria-current', 'page');
    else link.removeAttribute('aria-current');
  });
  document.querySelector('h1').textContent = current === 'home' ? 'Grand Hotel Showa' : (page.title ?? label);
  document.querySelector('article p').textContent = page.text;
  lookbook.hidden = current !== 'cafe';
  readingblock.hidden = current !== 'reading';
  const image = current === 'cafe' ? cafeImage : shopImage;
  heroImage.alt = image.alt;
  heroImage.width = image.width;
  heroImage.height = image.height;
  if (heroImage.getAttribute('src') !== image.src) heroImage.src = image.src;
  const action = document.querySelector('.action');
  action.textContent = page.action;
  action.href = '#' + page.next;
  document.title = label + ' | Grand Hotel Showa';
}
window.addEventListener('hashchange', renderPage);
renderPage();

