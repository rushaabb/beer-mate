/**
 * Beer Mate — Navbar Component
 */

export function renderNavbar() {
  const nav = document.getElementById('navbar');
  if (!nav) return;

  nav.innerHTML = `
    <div class="navbar">
      <div class="container navbar__inner">
        <a href="/" class="navbar__logo">🍺 Beer<span>Mate</span></a>
        <div class="navbar__links">
          <a href="/" id="nav-home">Pubs</a>
          <a href="/leaderboard" id="nav-leaderboard">Cheapest Pints</a>
          <a href="/update-price" id="nav-update">Update Price</a>
        </div>
        <div class="navbar__actions">
          <a href="/profile" class="btn btn-outline btn-sm">👤 Profile</a>
        </div>
      </div>
    </div>
  `;

  updateActiveLink();
}

export function updateActiveLink() {
  const path = window.location.pathname;
  document.querySelectorAll('.navbar__links a').forEach(a => {
    a.classList.toggle('active', a.getAttribute('href') === path);
  });
}
