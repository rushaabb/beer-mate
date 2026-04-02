/**
 * Beer Mate — Utility Helpers
 */

/**
 * Format a price number as a currency string.
 * @param {number} price
 * @param {string} currency  e.g. '€'
 * @returns {string}  e.g. '€5.40'
 */
export function formatPrice(price, currency = '₹') {
  return `${currency}${price.toFixed(0)}`;
}

/**
 * Classify a pint price as cheap / average / expensive relative to city median.
 * @param {number} price
 * @returns {'cheap'|'average'|'expensive'}
 */
export function priceCategory(price) {
  if (price < 280) return 'cheap';
  if (price < 420) return 'average';
  return 'expensive';
}

/**
 * Return a label + CSS class for the price category.
 */
export function priceBadge(price) {
  const cat = priceCategory(price);
  const map = {
    cheap:     { label: '💚 Great Value', cls: 'badge-green' },
    average:   { label: '🟡 Average',     cls: 'badge-amber' },
    expensive: { label: '🔴 Pricey',      cls: 'badge-red'   },
  };
  return map[cat];
}

/**
 * Format a date string relative to now (e.g. "2 days ago").
 * @param {string} dateStr
 * @returns {string}
 */
export function relativeDate(dateStr) {
  const now = new Date();
  const date = new Date(dateStr);
  const diffMs = now - date;
  const diffDays = Math.floor(diffMs / (1000 * 60 * 60 * 24));

  if (diffDays === 0) return 'Today';
  if (diffDays === 1) return 'Yesterday';
  if (diffDays < 7)  return `${diffDays} days ago`;
  if (diffDays < 30) return `${Math.floor(diffDays / 7)} weeks ago`;
  return date.toLocaleDateString('en-IE', { day: 'numeric', month: 'short', year: 'numeric' });
}

/**
 * Filter pubs by a search query (name, address, area).
 * @param {Array} pubs
 * @param {string} query
 * @returns {Array}
 */
export function filterPubs(pubs, query) {
  if (!query || !query.trim()) return pubs;
  const q = query.toLowerCase().trim();
  return pubs.filter(pub =>
    pub.name.toLowerCase().includes(q) ||
    pub.address.toLowerCase().includes(q) ||
    pub.area.toLowerCase().includes(q) ||
    pub.tags.some(tag => tag.includes(q))
  );
}

/**
 * Filter pubs by area.
 * @param {Array} pubs
 * @param {string|null} area
 * @returns {Array}
 */
export function filterByArea(pubs, area) {
  if (!area || area === 'all') return pubs;
  return pubs.filter(p => p.area === area);
}

/**
 * Sort pubs by cheapest pint price, ascending.
 * @param {Array} pubs
 * @returns {Array}
 */
export function sortByCheapestPint(pubs) {
  return [...pubs].sort((a, b) => {
    const aMin = Math.min(...a.pints.map(p => p.price));
    const bMin = Math.min(...b.pints.map(p => p.price));
    return aMin - bMin;
  });
}

/**
 * Sort pubs by rating, descending.
 * @param {Array} pubs
 * @returns {Array}
 */
export function sortByRating(pubs) {
  return [...pubs].sort((a, b) => b.rating - a.rating);
}

/**
 * Get the cheapest pint price for a pub.
 * @param {Object} pub
 * @returns {number}
 */
export function cheapestPintPrice(pub) {
  if (!pub.pints || pub.pints.length === 0) return Infinity;
  return Math.min(...pub.pints.map(p => p.price));
}

/**
 * Get the cheapest pint object for a pub.
 * @param {Object} pub
 * @returns {Object|null}
 */
export function cheapestPint(pub) {
  if (!pub.pints || pub.pints.length === 0) return null;
  return pub.pints.reduce((min, p) => p.price < min.price ? p : min, pub.pints[0]);
}

/**
 * Get unique areas from pubs list.
 * @param {Array} pubs
 * @returns {string[]}
 */
export function getAreas(pubs) {
  return [...new Set(pubs.map(p => p.area))].sort();
}

/**
 * Generate initials from a full name.
 * @param {string} name
 * @returns {string}
 */
export function getInitials(name) {
  return name
    .split(' ')
    .map(n => n[0])
    .join('')
    .toUpperCase()
    .slice(0, 2);
}

/**
 * Show a toast notification.
 * @param {string} message
 * @param {'success'|'error'|'info'} type
 * @param {number} duration  ms
 */
export function showToast(message, type = 'info', duration = 3000) {
  const container = document.getElementById('toast-container');
  if (!container) return;

  const toast = document.createElement('div');
  toast.className = `toast ${type}`;
  toast.textContent = message;
  container.appendChild(toast);

  setTimeout(() => {
    toast.style.opacity = '0';
    toast.style.transform = 'translateX(100%)';
    toast.style.transition = 'all 0.3s ease';
    setTimeout(() => toast.remove(), 300);
  }, duration);
}

/**
 * Escape HTML special characters.
 * @param {string} str
 * @returns {string}
 */
export function escapeHtml(str) {
  const div = document.createElement('div');
  div.appendChild(document.createTextNode(str));
  return div.innerHTML;
}
