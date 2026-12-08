/* CruiseCentral shared script: header, footer and homepage content.
   Later, move the arrays below into /data/*.json and load them with fetch(). */

const NAV = [
  ['Home', 'index.html'], ['Cruise Ships', 'ships.html'], ['Cruise Lines', 'cruise-lines.html'],
  ['Destinations', 'destinations.html'], ['Ship Tracking', 'tracking.html'],
  ['Comparisons', 'comparisons.html'], ['Planning', 'planning.html'], ['Cruise News', 'news.html']
];

const SHIPS = [
  { name: 'Icon of the Seas', line: 'Royal Caribbean', year: 2024, desc: 'The first Icon Class ship, built around eight neighborhoods and a huge water park.', img: 'images/icon-of-the-seas.jpg', href: 'ships/icon-of-the-seas.html' },
  { name: 'Wonder of the Seas', line: 'Royal Caribbean', year: 2022, desc: 'An Oasis Class ship with seven neighborhoods, big pools and Broadway-style shows.', img: 'images/wonder-of-the-seas.jpg', href: 'ships/wonder-of-the-seas.html' },
  { name: 'Carnival Celebration', line: 'Carnival Cruise Line', year: 2022, desc: 'A Excel Class ship with themed zones, a waterpark and plenty of casual dining.', img: 'images/carnival-celebration.jpg', href: 'ships/carnival-celebration.html' },
  { name: 'Norwegian Prima', line: 'Norwegian Cruise Line', year: 2022, desc: 'The lead ship of the Prima Class, with an open-air Ocean Boulevard and many dining choices.', img: 'images/norwegian-prima.jpg', href: 'ships/norwegian-prima.html' },
  { name: 'MSC World Europa', line: 'MSC Cruises', year: 2022, desc: 'A World Class ship powered by LNG, with a long promenade and a big aft Waterfront.', img: 'images/msc-world-europa.jpg', href: 'ships/msc-world-europa.html' },
  { name: 'Disney Wish', line: 'Disney Cruise Line', year: 2022, desc: 'A family-focused ship with Disney characters, themed dining and a Star Wars-inspired area.', img: 'images/disney-wish.jpg', href: 'ships/disney-wish.html' }
];

const LINES = ['Royal Caribbean', 'Carnival Cruise Line', 'Norwegian Cruise Line', 'MSC Cruises', 'Celebrity Cruises', 'Princess Cruises', 'Disney Cruise Line', 'Holland America Line', 'Virgin Voyages'];
const slug = s => s.toLowerCase().replace(/[^a-z0-9]+/g, '-').replace(/(^-|-$)/g, '');

const DESTINATIONS = ['Caribbean', 'Bahamas', 'Mediterranean', 'Alaska', 'Mexico', 'Northern Europe', 'South Pacific', 'Asia'];

// Comparisons read from SHIPS-style data. Fill in verified specs in /data when you build Stage 5.
const COMPARISONS = [
  { title: 'Icon of the Seas vs Wonder of the Seas', a: 'icon-of-the-seas', b: 'wonder-of-the-seas' },
  { title: 'Norwegian Prima vs MSC World Europa', a: 'norwegian-prima', b: 'msc-world-europa' },
  { title: 'Carnival Celebration vs Disney Wish', a: 'carnival-celebration', b: 'disney-wish' }
];

function renderHeader() {
  const page = location.pathname.split('/').pop() || 'index.html';
  const links = NAV.map(([t, h]) => `<a href="/${h}"${h === page ? ' aria-current="page"' : ''}>${t}</a>`).join('');
  document.getElementById('site-header').innerHTML = `
    <header class="header"><div class="container">
      <a class="logo" href="/index.html" aria-label="CruiseCentral home">Cruise<span>Central</span></a>
      <nav class="nav" id="nav" aria-label="Main">${links}</nav>
      <div>
        <a class="icon-btn" href="/search.html" aria-label="Search">
          <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round"><circle cx="11" cy="11" r="7"/><path d="M20 20l-3.5-3.5"/></svg></a>
        <button class="icon-btn menu-btn" id="menu-btn" aria-label="Open menu" aria-expanded="false" aria-controls="nav">
          <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round"><path d="M4 7h16M4 12h16M4 17h16"/></svg></button>
      </div>
    </div></header>`;
  const btn = document.getElementById('menu-btn'), nav = document.getElementById('nav');
  btn.addEventListener('click', () => btn.setAttribute('aria-expanded', nav.classList.toggle('open')));
}

function renderFooter() {
  document.getElementById('site-footer').innerHTML = `
    <footer class="footer"><div class="container">
      <div class="footer-grid">
        <div><a class="logo" href="/index.html">Cruise<span>Central</span></a><p>Your World of Cruising, All in One Place.</p></div>
        <ul>${NAV.map(([t, h]) => `<li><a href="/${h}">${t}</a></li>`).join('')}</ul>
      </div>
      <small>&copy; ${new Date().getFullYear()} CruiseCentral. Ship names and cruise lines belong to their owners.</small>
            <small class="credit">Designed and built by Andrew Pfenning</small>
    </div></footer>`;
}

function renderHome() {
  const ships = document.getElementById('featured-ships');
  if (!ships) return;
  ships.innerHTML = SHIPS.map(s => `
    <a class="card" href="/${s.href}">
      <div class="img" style="--bg:url('${s.img}')"></div>
      <div class="body"><h3>${s.name}</h3><div class="meta">${s.line}, launched ${s.year}</div><p>${s.desc}</p></div>
    </a>`).join('');
  document.getElementById('cruise-lines').innerHTML = LINES.map(l => `<a href="/cruise-lines/${slug(l)}.html">${l}</a>`).join('');
  document.getElementById('destinations').innerHTML = DESTINATIONS.map(d => `<a class="dest" href="/destinations/${slug(d)}.html" style="--bg:url('images/${slug(d)}.jpg')"><h3>${d}</h3></a>`).join('');
  document.getElementById('comparisons').innerHTML = COMPARISONS.map(c => `
    <a class="compare" href="/comparisons.html?a=${c.a}&b=${c.b}"><h3>${c.title}</h3><p>Compare size, capacity, year and more.</p></a>`).join('');
}

renderHeader(); renderFooter(); renderHome();