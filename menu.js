// 各樓層的示範文案，可在這裡改成正式介紹。
const pages = {
  home: {
    caption: 'GRAND HÔTEL SHŌWA',
    text: '從東京的日常出發，收藏一路上的料理、旅行與音樂。',
    action: '走進喫茶室', next: 'cafe'
  },
  cafe: {
    caption: '1F · CAFÉ',
    text: '今天的甜點是焦糖布丁。打上一圈鮮奶油，頂端放一顆紅櫻桃，配一杯剛沖好的深焙咖啡。',
    action: '前往閱覽室', next: 'reading'
  },
  reading: {
    caption: '2F · LIBRARY',
    text: '在靠窗的書架上，放著我出版的兩本書。這裡也收藏了從居家改造到東京生活的文字紀錄。',
    action: '翻看旅行手記', next: 'travel'
  },
  travel: {
    caption: '3F · TRAVEL JOURNAL',
    text: '從吉祥寺車站南口出發，沿著七井橋通往井之頭公園走。冬天的午後，陽光會穿過枝葉，落在池面上。',
    action: '前往音樂室', next: 'music'
  },
  music: {
    caption: '4F · MUSIC ROOM',
    text: '從鋼琴上的蕭邦夜曲，到吉他彈唱〈風になる〉，這裡記下我在東京練琴、與朋友一起登台的日子。',
    action: '回到首頁', next: 'home'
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
matchMedia('(max-width: 52rem)').addEventListener('change', () => drawer.close());

function renderPage() {
  const key = location.hash.slice(1);
  const current = Object.hasOwn(pages, key) ? key : 'home';
  const page = pages[current];
  const label = document.querySelector('#links a[href="#' + current + '"]').textContent;
  document.querySelectorAll('nav a').forEach(link => {
    if (link.hash === '#' + current) link.setAttribute('aria-current', 'page');
    else link.removeAttribute('aria-current');
  });
  document.querySelector('#caption').textContent = page.caption;
  document.querySelector('h1').textContent = current === 'home' ? '昭和大飯店' : label;
  document.querySelector('article p').textContent = page.text;
  const action = document.querySelector('.action');
  action.textContent = page.action;
  action.href = '#' + page.next;
  document.title = label + '｜昭和大飯店';
}
window.addEventListener('hashchange', renderPage);
renderPage();

const snow = document.querySelector('.snow');
for (let i = 0; i < 65; i++) {
  const flake = document.createElement('i');
  const size = 1 + Math.random() * 3;
  flake.style.width = flake.style.height = size + 'px';
  flake.style.left = Math.random() * 105 + '%';
  flake.style.opacity = .2 + Math.random() * .5;
  flake.style.animationDuration = 12 + Math.random() * 18 + 's';
  flake.style.animationDelay = -Math.random() * 30 + 's';
  snow.append(flake);
}
