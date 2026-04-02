/**
 * Beer Mate — Client-Side SPA Router
 */

const routes = {};
let currentPath = null;

/**
 * Register a route handler.
 * @param {string} path  e.g. '/', '/pubs/:id', '/update-price'
 * @param {Function} handler  (params) => HTMLElement | string
 */
export function route(path, handler) {
  routes[path] = handler;
}

/**
 * Navigate to a path and render the corresponding page.
 * @param {string} path
 * @param {boolean} pushState
 */
export function navigate(path, pushState = true) {
  if (pushState && path !== currentPath) {
    window.history.pushState({}, '', path);
  }
  currentPath = path;
  render(path);
}

/** Match a URL path against a route pattern and extract params. */
function matchRoute(path) {
  for (const pattern of Object.keys(routes)) {
    const paramNames = [];
    const regexStr = pattern
      .replace(/:([^/]+)/g, (_, name) => {
        paramNames.push(name);
        return '([^/]+)';
      })
      .replace(/\//g, '\\/');

    const regex = new RegExp(`^${regexStr}$`);
    const match = path.match(regex);

    if (match) {
      const params = {};
      paramNames.forEach((name, i) => {
        params[name] = decodeURIComponent(match[i + 1]);
      });
      return { handler: routes[pattern], params };
    }
  }
  return null;
}

/** Render the current path into the #app element. */
function render(path) {
  const app = document.getElementById('app');
  const loading = document.getElementById('loading-screen');
  if (loading) loading.style.display = 'none';

  const matched = matchRoute(path);
  if (!matched) {
    app.innerHTML = `
      <div style="text-align:center;padding:5rem 1rem;">
        <div style="font-size:4rem;margin-bottom:1rem">🍺</div>
        <h1 style="font-family:var(--font-display);font-size:2rem;margin-bottom:0.5rem">Page not found</h1>
        <p style="color:var(--text-secondary);margin-bottom:2rem">Looks like this pint was never poured.</p>
        <button class="btn btn-primary" onclick="navigate('/')">Back to Home</button>
      </div>
    `;
    return;
  }

  const content = matched.handler(matched.params);
  if (typeof content === 'string') {
    app.innerHTML = content;
  } else if (content instanceof HTMLElement) {
    app.innerHTML = '';
    app.appendChild(content);
  }

  // Scroll to top on navigation
  window.scrollTo({ top: 0, behavior: 'smooth' });
}

/** Initialise the router (call once on app start). */
export function initRouter() {
  // Handle browser back/forward
  window.addEventListener('popstate', () => {
    render(window.location.pathname);
  });

  // Intercept all internal link clicks
  document.addEventListener('click', (e) => {
    const anchor = e.target.closest('a[href]');
    if (!anchor) return;
    const href = anchor.getAttribute('href');
    if (href && href.startsWith('/') && !href.startsWith('//')) {
      e.preventDefault();
      navigate(href);
    }
  });

  // Render initial route
  render(window.location.pathname);
}
