/**
 * Beer Mate — App Entry Point
 * Bootstraps the SPA: renders the navbar, registers all routes, and starts the router.
 */

import { route, navigate, initRouter } from './utils/router.js';
import { renderNavbar, updateActiveLink } from './components/Navbar.js';
import {
  renderHomePage,        initHomePageEvents,
  renderPubDetailPage,
  renderUpdatePricePage, initUpdatePricePageEvents,
  renderRatePage,        initRatePageEvents,
  renderLeaderboardPage,
  renderProfilePage
} from './pages/index.js';
import { showToast } from './utils/helpers.js';

// Make navigate and showToast globally accessible for inline HTML event handlers
window.navigate = navigate;
window.showToast = showToast;

// ---- Register Routes ----
route('/', () => {
  const html = renderHomePage();
  setTimeout(() => initHomePageEvents(), 0);
  return html;
});

route('/pubs/:id', ({ id }) => {
  return renderPubDetailPage({ id });
});

route('/update-price', () => {
  const html = renderUpdatePricePage({});
  setTimeout(() => initUpdatePricePageEvents(), 0);
  return html;
});

route('/update-price/:id', ({ id }) => {
  const html = renderUpdatePricePage({ id });
  setTimeout(() => initUpdatePricePageEvents(), 0);
  return html;
});

route('/rate/:id', ({ id }) => {
  const html = renderRatePage({ id });
  setTimeout(() => initRatePageEvents(), 0);
  return html;
});

route('/rate', () => {
  const html = renderRatePage({});
  setTimeout(() => initRatePageEvents(), 0);
  return html;
});

route('/leaderboard', () => {
  return renderLeaderboardPage();
});

route('/profile', () => {
  return renderProfilePage();
});

// ---- Init ----
function init() {
  // Render persistent navbar
  renderNavbar();

  // Re-highlight active nav link on every navigation
  const originalNavigate = window.navigate;
  window.navigate = (path, pushState = true) => {
    originalNavigate(path, pushState);
    updateActiveLink();
  };

  // Start SPA router
  initRouter();
}

init();
