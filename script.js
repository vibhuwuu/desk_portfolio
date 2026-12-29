/* EDIT HERE: page = [title, text, image, link] */
const soon = t => [t, 'Add your artwork here'];
const campaignCopy = {
  title: 'Festive Campaigns & Visual Communication',
  brand: 'Sricure',
  paragraphs: [
    "A series of festive and brand communication creatives developed for Sricure, an Ayurvedic formulation lab.",
    "The project explores how a healthcare and wellness brand can communicate its identity through culturally relevant festive campaigns while maintaining a consistent and recognisable visual language.",
    "From conceptualising visual themes and selecting colour palettes to experimenting with typography, product compositions, illustrations and lighting, each creative was designed to balance the brand's identity with the emotion and symbolism of the occasion.",
    "The objective was to create engaging, visually distinctive communication that connects traditional values with a contemporary brand aesthetic."
  ]
};
const BOOKS = {
  work: [
    {
      ...campaignCopy,
      posters: [
        [[317, 'Navratri greeting with marigolds'], [46, 'Diwali diya in a floral rangoli']],
        [[259, 'Celebrate good health'], [270, 'Diverse expertise'], [271, 'Victory of good health']],
        [[258, 'Dussehra at sunset'], [48, 'Lord Dhanvantari']],
        [[47, 'Diwali lamps'], [311, 'Gandhi Jayanti tribute']]
      ]
    },
    {
      title: 'Packaging Colour Studies', brand: 'Sricure', image: 'img/p3.jpg',
      paragraphs: ['Three carton designs explore red, yellow and navy palettes. The unfolded layouts show how each colour carries from the front panel to the product details on the sides.']
    },
    {
      title: 'Sricure — B2B PCD Posters',
      client: 'Sricure (Studio Sans)',
      paragraphs: [
        'Promotional poster series for Sricure’s Ayurveda PCD starter kits, structured to make product bundles, quantities, and ₹10,000 offer pricing easy to scan at a glance.',
        'A three-variation B2B poster set designed to pitch Ayurveda PCD franchise kits to distributors. Built around earthy botanical tones, clear hierarchy for SKUs and inclusions, and high-contrast pricing blocks for quick sharing across digital and print channels.'
      ],
      posters: [
        [[44, 'PCD starter kit with individual quantity labels']],
        [[254, 'PCD starter kit on dark green']],
        [[45, 'PCD starter kit with a two-column checklist']]
      ]
    },
    {
      title: 'Sricure — Social Media Concept (Unused)',
      client: 'Sricure (Studio Sans)',
      role: 'Visual & Brand Designer',
      paragraphs: [
        'An exploratory clinical social direction positioning Sricure as a science-led Ayurvedic formulation lab rather than a traditional herbal feed.',
        'An unused social media direction for Sricure that reframed the brand through a clinical, research-lab lens. Clean white-and-sage framing, macro formulation textures, and structured philosophy/methodology tiles highlight its 40-year heritage without leaning on cliché herbal tropes.'
      ],
      gallery: {
        folder: 'social media concept', label: 'Sricure social media concept',
        images: [255, 256, 257]
      }
    },
    {
      title: 'Sindhi Sweets — QSR Wrap Sleeve Ideations',
      client: 'Sindhi Sweets',
      role: 'Visual & Brand Designer',
      paragraphs: [
        'Eight bold, heritage-inspired paper sleeve directions for Sindhi Sweets’ QSR wraps, balancing high-impact shelf contrast with nostalgic Indian geometry.',
        'Eight wrap-sleeve concepts for Sindhi Sweets (“Since 1976”), testing how traditional geometric motifs, rich color blocking, and clear wordmark framing hold up on fast-moving QSR food packaging.'
      ],
      gallery: {
        folder: 'sindhi sweets paper sleeve', label: 'Sindhi Sweets wrap sleeve',
        layout: 'sleeves', images: [262, 263, 264, 265, 266, 267, 268, 269]
      }
    },
    {
      title: 'Animal Playing Cards', brand: 'PEP', image: 'img/p7.jpg',
      paragraphs: ['Each card introduces an animal through a photograph, a prominent name and a set of facts. Colour and illustration give each animal its own setting while the consistent layout makes the cards easy to compare.']
    },
    {
      title: 'Social Media Grid', brand: 'Ajewels by Anmol', image: 'img/p8.jpg',
      paragraphs: ['Fashion portraits alternate with close-up jewellery illustrations. The two rows move between the full outfit and the details of individual pieces.']
    },
    {
      title: 'Happinest — Backlit Retail Fridge Banners',
      client: 'Happinest',
      role: 'Visual Designer',
      paragraphs: [
        'A three-colorway backlit display banner series designed for the top of Happinest’s mall retail fridges, built for instant shelf visibility and quick product recognition.',
        "Three backlit header banner variations created for Happinest’s retail fridge units in malls. Designed in cream, golden yellow, and vibrant orange palettes with bold, high-contrast typography and sticker-style packaging cutouts to catch shoppers' eyes from a distance and spotlight their antibiotic-free, golden-yolk eggs."
      ],
      banners: ['orange', 'golden-yellow', 'cream']
    },
    {
      title: 'More to Explore',
      studies: [
        { image: 'img/p3.jpg', title: 'Sricure packaging', url: '' },
        { image: 'img/p7.jpg', title: 'PEP animal playing cards', url: '' },
        { image: 'img/p8.jpg', title: 'Ajewels social media', url: '' }
      ]
    }
  ],
  illus: [soon('Illustration'), soon('Characters'), soon('Sketches')],
  // Each spread starts with the right-hand feature, then the left-hand photos.
  photo: [
    [[9068866,'Red chrysanthemum'], [16542740,'White blossoms against black'], [9068864,'A fading rose'], [8355751,'Veins of a green leaf']],
    [[8355779,'Monochrome station platform'], [40003591,'Building under construction'], [16542741,'Stacked steel beams'], [16542742,'Bird on a brick wall']],
    [[9068867,'Wet leaves against blue'], [9068861,'Raindrops on a ledge'], [16542743,'Clover on the ground'], [9068852,'Dense green foliage']],
    [[9068854,'Cars beneath a cloudy sky'], [16542744,'Sunset between steel rods'], [16542745,'Railway lines at dusk']],
    [[8328030,'Red flowers against a bright sky'], [40003665,'Framed orange flowers'], [8355767,'Hanging red blossoms'], [9068863,'Yellow flower in sunlight']],
    [[9068860,'Looking up a tree trunk'], [16542747,'Sunlight through clouds'], [9068857,'Treetops under a blue sky']],
    [[9068853,'Flames in a bowl'], [8355776,'Bird in the twilight sky'], [8355777,'A dark object on the forest floor'], [8355778,'Trees at dusk']],
    [[16542746,'Leaves seen from below'], [9068856,'Three friends posing together'], [8355780,'Sneaker beside a flowerpot']]
  ],
  about: [
    ['About me', 'Visual and brand designer at Studio Sans. M.Des in Experience Design, NIFT Panchkula.'],
    ['Resume', 'Opens as a PDF', '', 'resume.pdf']
  ]
};

/* desktop x,y,w,h,tilt then phone x,y,w,h */
const ITEMS = [
  ['work', 'Work book', 'Projects', '#1f1f22', 190, 250, 400, 520, -5, 30, 150, 220, 290],
  ['illus', 'Illustration', 'Sketchbook', '#d59a1e', 805, 410, 280, 330, -8, 250, 255, 155, 185],
  ['photo', 'Photo album', 'My Pexels shots', '#35507a', 1080, 130, 330, 260, 5, 30, 465, 200, 150],
  ['about', 'About me / CV', 'Open folder', '#d9b77c', 1260, 470, 200, 280, 4, 250, 580, 140, 170]
];

const desk = document.querySelector('#desk');

function add(tag, cls, html, c, p) {
  const e = document.createElement(tag);
  e.className = 'o ' + cls;
  e.innerHTML = html;
  e.style.cssText = ['x', 'y', 'w', 'h']
    .map((k, i) => `--${k}:${p[i]}px;--m${k}:${p[i+5]}px`)
    .join(';') + `;--r:${p[4]}deg;--c:${c}`;
  desk.append(e);
  return e
}

ITEMS.forEach(([id, t, s, c, ...p]) =>
  add('button', 'book', `${t}<small>${s}</small>`, c, p).dataset.book = id
);

[
  ['UI/UX design', '#ffe476', 590, 240, -7, 20, 645],
  ['Graphic design', '#ffadc0', 930, 260, 5, 130, 660],
  ['Artist', '#a8e0f0', 1270, 330, -4, 20, 730],
  ['Graffiti', '#c6ee8d', 600, 760, 6, 130, 740],
  ['Hand lettering', '#ffc27a', 750, 765, -5, 135, 380]
].forEach(([t, c, x, y, r, mx, my]) =>
  add('button', 'note', t, c, [x, y, 140, 120, r, mx, my, 100, 70])
);

add('button', 'cutout', '<img src="img/headphones.png" alt="Navy blue JBL headphones">', 'transparent',
  [132, 36, 246, 212, -9, 268, 119, 126, 109]);
add('button', 'cutout', '<img src="img/earbuds.png" alt="Coiled white wired earbuds">', 'transparent',
  [618, 490, 166, 150, 8, 278, 462, 98, 90]);

const L = document.querySelector('.leaves');
for (let i = 0; i < 22; i++) {
  const x = 98 - (i * 37 % 70), y = 2 + (i * 23 % 62);
  L.innerHTML += `<path d="M0 0Q8 -7 17 0Q8 7 0 0" transform="translate(${x} ${y}) rotate(${i*47})" fill="#3a2410"/>`
}

const fit = () => {
  const m = innerWidth <= 700, s = Math.min(innerWidth / (m ? 420 : 1600), innerHeight / (m ? 820 : 960));
  desk.style.transform = `translate(-50%,-50%) scale(${s})`
};

// Each car steers through the midpoints between fresh, independent waypoints.
// Keeping all control points inside the viewport keeps the entire curve inside.
const reducedMotion = matchMedia('(prefers-reduced-motion: reduce)');
const cars = Array.from(document.querySelectorAll('.racer'), (element, index) => ({
  element, start: index ? { x: .9, y: .8 } : { x: .1, y: .2 },
  bend: { x: .25 + Math.random() * .5, y: Math.random() },
  t: 0, speed: 0, steering: 0
}));

function chooseDestination(car) {
  const { start, bend, width, height } = car;
  const heading = Math.atan2((bend.y - start.y) * height, (bend.x - start.x) * width);
  // Prefer longer stretches and avoid abrupt U-turns near the corners.
  let best = -Infinity;
  for (let i = 0; i < 12; i++) {
    const x = Math.random(), y = Math.random();
    const dx = (x - bend.x) * width, dy = (y - bend.y) * height;
    const turn = Math.atan2(dy, dx) - heading;
    const distance = Math.hypot(dx, dy) / Math.hypot(width, height);
    const alignment = Math.cos(turn);
    const score = Math.min(distance, .5) + .28 * alignment + Math.random() * .32
      - (alignment < -.92 ? 1 : 0);
    if (score > best) {
      best = score;
      car.next = { x, y };
    }
  }
  car.end = { x: (bend.x + car.next.x) / 2, y: (bend.y + car.next.y) / 2 };
  car.pace = .25 + Math.random() * .16;
}

function drive(car, dt) {
  const { start, bend, end, t, width, height, margin } = car;
  // Interpolate along a quadratic curve. Its tangent also gives the steering angle.
  const mix = (a, b) => a + (b - a) * t;
  const ax = mix(start.x, bend.x), ay = mix(start.y, bend.y);
  const bx = mix(bend.x, end.x), by = mix(bend.y, end.y);
  const x = margin + mix(ax, bx) * width, y = margin + mix(ay, by) * height;
  const dx = (bx - ax) * width, dy = (by - ay) * height;
  car.element.style.transform = `translate3d(${x}px, ${y}px, 0) translate(-50%, -50%) rotate(${Math.atan2(dy, dx)}rad)`;

  const tangent = Math.hypot(dx, dy);
  const cruise = car.pace * Math.hypot(width, height);
  const target = Math.min(cruise, 2.6 * tangent + 30);
  car.speed += (target - car.speed) * (1 - Math.exp(-4 * dt));
  // Slow down for sharp bends so the nose follows the turn without snapping.
  const ddx = (end.x - 2 * bend.x + start.x) * width;
  const ddy = (end.y - 2 * bend.y + start.y) * height;
  // Signed curvature sets the front wheel angle. Ease back to center on straights.
  const cross = dx * ddy - dy * ddx;
  const curvature = cross / Math.max(1, 2 * tangent ** 3);
  const steering = Math.max(-.55, Math.min(.55, Math.atan(car.wheelbase * curvature)));
  car.steering += (steering - car.steering) * (1 - Math.exp(-14 * dt));
  car.element.style.setProperty('--steer', car.steering.toFixed(4) + 'rad');

  // The tangent changes linearly. Limit its next angle to four radians per second.
  const slope = Math.tan(4 * dt);
  const limit = Math.abs(cross) - slope * (dx * ddx + dy * ddy);
  const turnStep = limit > 0 ? slope * tangent * tangent / limit : 1;
  car.t += Math.min(.05, dt * car.speed / Math.max(1, 2 * tangent), turnStep);
  if (car.t >= 1) {
    car.t = 0;
    car.start = end;
    car.bend = car.next;
    chooseDestination(car);
  }
}

function layout() {
  fit();
  const { clientWidth, clientHeight } = document.documentElement;
  for (const car of cars) {
    car.margin = Math.ceil(car.element.offsetWidth * .58);
    car.wheelbase = car.element.offsetWidth * .6;
    car.width = clientWidth - 2 * car.margin;
    car.height = clientHeight - 2 * car.margin;
    if (!car.end) chooseDestination(car);
    drive(car, 0);
  }
}

let frame, lastFrame;
function animateCars(now) {
  const dt = Math.max(0, Math.min(.05, (now - lastFrame) / 1000));
  lastFrame = now;
  for (const car of cars) drive(car, dt);
  frame = requestAnimationFrame(animateCars);
}

function updateMotion() {
  cancelAnimationFrame(frame);
  lastFrame = performance.now();
  if (!reducedMotion.matches && !document.hidden) frame = requestAnimationFrame(animateCars);
}

window.addEventListener('resize', layout);
document.addEventListener('visibilitychange', updateMotion);
reducedMotion.addEventListener('change', updateMotion);
layout();
updateMotion();

let selected = null, drag = null;

function selectItem(item) {
  selected?.classList.remove('selected');
  selected = item;
  selected?.classList.add('selected');
}

function positionItem(item, x, y) {
  // Store separate desk coordinates for the desktop and phone layouts.
  const prefix = innerWidth <= 700 ? '--m' : '--';
  const w = item.offsetWidth, h = item.offsetHeight;
  const angle = parseFloat(item.style.getPropertyValue('--r')) * Math.PI / 180;
  const sin = Math.abs(Math.sin(angle)), cos = Math.abs(Math.cos(angle));
  const dx = Math.max(0, (w * cos + h * sin - w) / 2);
  const dy = Math.max(0, (h * cos + w * sin - h) / 2);
  const clamp = (value, margin, limit) => Math.max(margin, Math.min(value, limit - margin));
  item.style.setProperty(prefix + 'x', clamp(x, dx, desk.clientWidth - w) + 'px');
  item.style.setProperty(prefix + 'y', clamp(y, dy, desk.clientHeight - h) + 'px');
}

document.addEventListener('pointerdown', e => {
  if (!drag && !e.target.closest('.o')) selectItem(null);
});

for (const item of desk.querySelectorAll('.o')) {
  const bookId = item.dataset.book;
  let moved = false;
  item.title = (bookId ? 'Click to open. ' : '') + 'Drag or use arrow keys to move';
  item.onclick = e => {
    // A pointer click can follow a drag after pointer capture is released.
    if (moved && e.detail !== 0) return;
    if (bookId) open_(bookId);
    else selectItem(item);
  };
  item.onpointerdown = e => {
    if (!e.isPrimary || e.button !== 0 || drag) return;
    moved = false;
    selectItem(item);
    item.setPointerCapture(e.pointerId);
    drag = {
      id: e.pointerId, x: e.clientX, y: e.clientY,
      left: item.offsetLeft, top: item.offsetTop,
      scale: desk.getBoundingClientRect().width / desk.offsetWidth
    };
  };
  item.onpointermove = e => {
    if (drag?.id !== e.pointerId || !item.hasPointerCapture(e.pointerId)) return;
    const dx = e.clientX - drag.x, dy = e.clientY - drag.y;
    if (!moved && Math.hypot(dx, dy) < 5) return;
    moved = true;
    item.classList.add('dragging');
    positionItem(item, drag.left + dx / drag.scale, drag.top + dy / drag.scale);
  };
  item.onlostpointercapture = e => {
    if (drag?.id !== e.pointerId) return;
    item.classList.remove('dragging');
    drag = null;
  };
  item.onkeydown = e => {
    if (e.key === 'Escape') {
      selectItem(null);
      item.blur();
      return;
    }
    const direction = { ArrowLeft: [-1, 0], ArrowRight: [1, 0], ArrowUp: [0, -1], ArrowDown: [0, 1] }[e.key];
    if (!direction || drag) return;
    e.preventDefault();
    selectItem(item);
    const step = e.shiftKey ? 20 : 5;
    positionItem(item, item.offsetLeft + direction[0] * step, item.offsetTop + direction[1] * step);
  };
}

const view = document.querySelector('#view'), spread = document.querySelector('.spread'), cue = document.querySelector('#cue');
let book, i = 0, busy = false, opener;

const nav = document.querySelector('.project-nav');
const previous = nav.querySelector('#previous');
const next = nav.querySelector('#next');
let turnTimer, lastWheel = 0;

const preview = document.querySelector('#poster-preview');
preview.onclick = () => preview.close();

function artwork(project) {
  if (project.gallery) {
    const { folder, label, layout = '', images } = project.gallery;
    const items = images.map((id, index) =>
      `<img src="img/${folder}/web-${id}.png" alt="${label} ${index + 1}" decoding="async">`
    );
    return `<div class="poster-board" aria-label="${label}" role="region">
      <div class="poster-columns ${layout}">${items.join('')}</div>
    </div>`;
  }
  if (project.banners) {
    const banners = project.banners.map(color =>
      `<img src="img/happinest-${color}.webp" alt="Happinest ${color} fridge banner — Naturally Golden Yellow Yolk">`
    );
    return `<div class="fridge-banners">${banners.join('')}</div>`;
  }
  if (!project.posters) {
    return `<img src="${project.image}" alt="${project.brand} — ${project.title}">`;
  }
  const columns = project.posters.map(column => {
    const images = column.map(([id, alt]) =>
      `<img src="img/sricure/${id}.webp" alt="${alt}">`
    ).join('');
    return `<div class="poster-column">${images}</div>`;
  });
  return `<div class="poster-board" aria-label="Sricure posters" role="region">
    <div class="poster-columns ${columns.length === 4 ? 'festive' : ''}">${columns.join('')}</div>
  </div>`;
}

function showProject() {
  const project = book[i];
  if (project.studies) {
    spread.innerHTML = `<section class="explore" tabindex="0">
      <h2>${project.title}</h2>
      <div class="prints">${project.studies.map(({ image, title, url }) =>
        `<a class="print" ${url ? `href="${url}" target="_blank" rel="noopener noreferrer"` : 'aria-disabled="true"'}>
          <img src="${image}" alt="${title}" draggable="false">
          <span>${url ? 'View case study on Behance ↗' : 'Behance link coming soon'}</span>
        </a>`
      ).join('')}</div>
    </section>`;
    updateNav();
    return;
  }
  spread.innerHTML = `<div class="project">
    <article tabindex="0">
      <h2>${project.title}</h2>
      ${project.brand ? `<strong>Brand: ${project.brand}</strong>` : ''}
      ${project.paragraphs.map(text => `<p>${text}</p>`).join('')}
      ${project.client ? `<strong>Client: ${project.client}</strong>` : ''}
      ${project.role ? `<br><strong>Role: ${project.role}</strong>` : ''}
    </article>
    ${artwork(project)}
  </div>`;
  enablePreview();
  updateNav();
}

function enablePreview() {
  for (const poster of spread.querySelectorAll('img')) {
    poster.draggable = false;
    poster.tabIndex = 0;
    poster.setAttribute('role', 'button');
    poster.setAttribute('aria-label', 'Enlarge ' + poster.alt);
    poster.onclick = () => {
      const image = preview.querySelector('img');
      image.src = poster.src;
      image.alt = poster.alt;
      preview.showModal();
    };
    poster.onkeydown = e => {
      if (e.key === 'Enter' || e.key === ' ') {
        e.preventDefault();
        poster.click();
      }
    };
  }
}

function updateNav() {
  previous.disabled = i === 0;
  next.disabled = i === book.length - 1;
  nav.querySelector('span').textContent = `${i + 1} / ${book.length}`;
}

function page(p, cls) {
  if (book === BOOKS.photo) {
    const photos = cls === 'l' || cls === 'back' ? p.slice(1) : p.slice(0, 1);
    const layout = photos.length === 3 ? (p[0][0] % 2 ? 'trio reverse' : 'trio') : '';
    return `<div class="pg ${cls} ${layout}">${photos.map(([id, alt]) =>
      `<img src="img/photo album/pexels-ayushman-68656330-${id}.jpg" alt="${alt}" draggable="false">`
    ).join('')}</div>`;
  }
  return p
  ? `<div class="pg ${cls}"><h2>${p[0]}</h2>${p[2]?`<img src="${p[2]}" alt="${p[0]}">`:''}<p>${p[1]||''}</p>${p[3]?`<a class="tool" href="${p[3]}" target="_blank">Open resume PDF</a>`:''}</div>`
  : `<div class="pg ${cls}"></div>`;
}
const phone = () => innerWidth <= 700;
function left(n) {
  if (book === BOOKS.photo) return book[n];
  return n ? [book[n - 1][0], 'Keep scrolling'] : ['Hello', 'Scroll to flip'];
}

function show() {
  if (book === BOOKS.work) return showProject();
  spread.innerHTML = page(left(i), 'l') + page(book[i], 'r');
  if (book === BOOKS.photo) {
    enablePreview();
    updateNav();
    return;
  }
  cue.textContent = (i < book.length - 1 ? 'Scroll or swipe to flip' : 'Last page, scroll up to go back') + `  ${i+1}/${book.length}`
}

function turnProject(n) {
  const outgoing = spread.firstElementChild;
  const forward = n > i;
  i = n;
  showProject();
  if (matchMedia('(prefers-reduced-motion: reduce)').matches) return;

  busy = true;
  const incoming = spread.firstElementChild;
  const sheet = forward ? outgoing : incoming;
  outgoing.inert = true;
  spread.classList.add('turning');
  spread.append(outgoing);
  sheet.classList.add('sheet');
  if (!forward) sheet.classList.add('returning');
  const finish = () => {
    if (!spread.contains(outgoing)) return;
    outgoing.remove();
    sheet.classList.remove('sheet', 'returning');
    spread.classList.remove('turning');
    busy = false;
  };
  const animation = sheet.getAnimations()[0];
  if (animation) animation.finished.then(finish, finish);
  else finish();
}

function flip(d) {
  const n = i + d;
  if (busy || n < 0 || n >= book.length) return;

  if (book === BOOKS.work) return turnProject(n);
  if (book === BOOKS.photo && phone()) {
    i = n;
    show();
    return;
  }
  busy = true;
  const a = Math.min(i, n), b = a + 1;
  spread.innerHTML = page(left(a), 'l') + page(book[b], 'r') +
    `<div class="leaf">${page(book[a],'front')}${page(left(b),'back')}</div>`;
  const f = spread.querySelector('.leaf');
  const turn = phone() ? 'rotateY(-105deg)' : 'rotateY(-180deg)';

  if (d < 0) {
    f.style.transition = 'none';
    f.style.transform = turn
  }

  f.offsetWidth;
  f.style.transition = '';
  f.style.transform = d > 0 ? turn : 'none';

  turnTimer = setTimeout(() => {
    i = n;
    busy = false;
    show()
  }, 720)
}

function open_(id) {
  opener = document.activeElement;
  book = BOOKS[id];
  spread.classList.toggle('sketchbook', id === 'work');
  spread.classList.toggle('album', id === 'photo');
  nav.hidden = id !== 'work' && id !== 'photo';
  nav.setAttribute('aria-label', id === 'photo' ? 'Photo spreads' : 'Projects');
  cue.hidden = !nav.hidden;
  i = 0;
  view.classList.add('on');
  show();
  if (book === BOOKS.work) spread.firstElementChild.classList.add('opening');
  close_.focus()
}

const close_ = document.querySelector('#close');

function shut() {
  clearTimeout(turnTimer);
  spread.classList.remove('turning');
  busy = false;
  view.classList.remove('on');
  opener && opener.focus()
}

close_.onclick = shut;
previous.onclick = () => flip(-1);
next.onclick = () => flip(1);
cue.onclick = () => flip(1);

view.addEventListener('wheel', e => {
  if (preview.open) return;
  if (book === BOOKS.work) {
    const board = e.target.closest('.poster-board');
    if (board && board.scrollHeight > board.clientHeight) return;
    const elapsed = e.timeStamp - lastWheel;
    lastWheel = e.timeStamp;
    if (elapsed < 180) return;
  }
  const article = e.target.closest('.project article, .explore');
  if (article && (e.deltaY < 0 ? article.scrollTop > 0 :
    article.scrollTop + article.clientHeight < article.scrollHeight - 1)) return;
  if (Math.abs(e.deltaY) > 20) flip(Math.sign(e.deltaY))
}, { passive: true });

let s, swiped = false;
view.onpointercancel = () => s = null;
view.onpointerdown = e => {
  swiped = false;
  s = [e.clientX, e.clientY];
};
view.addEventListener('click', e => {
  if (swiped && e.detail && book === BOOKS.photo) e.stopPropagation();
}, true);

view.onpointerup = e => {
  if (!s) return;
  const x = s[0] - e.clientX, y = s[1] - e.clientY, d = Math.abs(x) > Math.abs(y) ? x : y;
  swiped = Math.abs(d) > 50;
  if (swiped && !(e.target.closest('.explore') && Math.abs(y) > Math.abs(x))) flip(Math.sign(d))
};

onkeydown = e => {
  if (!view.classList.contains('on')) return;
  if (preview.open) return;
  if (e.key === 'Escape') shut();
  if (e.target.closest('.project article, .poster-board, .explore') && ['ArrowUp', 'ArrowDown'].includes(e.key)) return;
  if (['ArrowRight', 'ArrowDown'].includes(e.key)) flip(1);
  if (['ArrowLeft', 'ArrowUp'].includes(e.key)) flip(-1)
};
