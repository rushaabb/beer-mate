/**
 * Beer Mate — Pages
 * All page-level render functions for the SPA.
 */

import PUBS, { getCheapestPints } from '../data/pubs.js';
import USERS from '../data/users.js';
import {
  filterPubs, filterByArea, sortByCheapestPint, sortByRating,
  cheapestPint, cheapestPintPrice, formatPrice, priceBadge,
  relativeDate, getAreas, getInitials, showToast, escapeHtml
} from '../utils/helpers.js';
import { navigate } from '../utils/router.js';

/* ============================================================
   HOME PAGE
   ============================================================ */
export function renderHomePage() {
  const areas = getAreas(PUBS);

  return `
    <div class="home-hero">
      <div class="container">
        <div class="home-hero__eyebrow">🍺 Mumbai's Beer Guide</div>
        <h1 class="home-hero__title">
          Find the <span class="highlight">Cheapest Pint</span><br/>in Town
        </h1>
        <p class="home-hero__subtitle">
          Community-powered pub prices, ratings, and reviews. Updated daily by real drinkers.
        </p>
        <div class="home-hero__search">
          <div class="search-bar" id="hero-search">
            <span class="search-bar__icon">🔍</span>
            <input
              type="text"
              id="search-input"
              placeholder="Search pubs, areas, or beer types…"
              autocomplete="off"
            />
          </div>
        </div>
        <div class="home-hero__stats">
          <div class="stat-item">
            <div class="stat-item__num">${PUBS.length}</div>
            <div class="stat-item__label">Pubs listed</div>
          </div>
          <div class="stat-item">
            <div class="stat-item__num">${PUBS.reduce((n, p) => n + p.pints.length, 0)}</div>
            <div class="stat-item__label">Pint prices tracked</div>
          </div>
          <div class="stat-item">
            <div class="stat-item__num">${PUBS.reduce((n, p) => n + p.reviewCount, 0)}</div>
            <div class="stat-item__label">Reviews</div>
          </div>
        </div>
      </div>
    </div>

    <div class="container">
      <!-- Filters -->
      <div class="filters-row" id="filters-row">
        <div class="filter-chip active" data-filter="all">All Pubs</div>
        <div class="filter-chip" data-filter="open">Open Now</div>
        <div class="filter-chip" data-sort="cheap">Cheapest First</div>
        <div class="filter-chip" data-sort="rating">Top Rated</div>
        ${areas.map(a => `<div class="filter-chip" data-area="${a}">${a}</div>`).join('')}
      </div>

      <!-- Pub Grid -->
      <div class="pub-grid" id="pub-grid">
        ${renderPubCards(sortByCheapestPint(PUBS))}
      </div>
    </div>
  `;
}

function renderPubCards(pubs) {
  if (!pubs.length) {
    return `
      <div class="empty-state" style="grid-column:1/-1">
        <div class="empty-state__icon">🍺</div>
        <div class="empty-state__title">No pubs found</div>
        <div class="empty-state__desc">Try a different search or filter.</div>
      </div>`;
  }
  return pubs.map(pub => {
    const cp = cheapestPint(pub);
    const badge = cp ? priceBadge(cp.price) : null;
    const stars = renderStars(pub.rating);
    return `
      <div class="pub-card" onclick="navigate('/pubs/${pub.id}')">
        <div class="pub-card__image-placeholder">${pub.emoji}</div>
        ${badge ? `<div class="pub-card__badge">${badge.label}</div>` : ''}
        <div class="pub-card__body">
          <div class="pub-card__name">${escapeHtml(pub.name)}</div>
          <div class="pub-card__address">📍 ${escapeHtml(pub.address)}</div>
          <div class="pub-card__footer">
            <div>
              <div class="star-rating">${stars}</div>
              <div class="rating-count">${pub.reviewCount} reviews</div>
            </div>
            ${cp ? `
              <div class="price-tag ${cp.price < 280 ? 'price-tag--cheap' : ''}">
                <span class="price-tag__currency">₹</span>
                <span class="price-tag__amount">${cp.price.toFixed(0)}</span>
                <span class="price-tag__unit">/ drink</span>
              </div>` : ''}
          </div>
        </div>
      </div>
    `;
  }).join('');
}

function renderStars(rating, interactive = false) {
  return [1, 2, 3, 4, 5].map(i => {
    const filled = i <= Math.round(rating) ? 'filled' : '';
    const intr = interactive ? 'interactive' : '';
    return `<span class="star ${filled} ${intr}" data-star="${i}">★</span>`;
  }).join('');
}

export function initHomePageEvents() {
  let currentSort = 'cheap';
  let currentArea = 'all';
  let currentQuery = '';
  let showOpenOnly = false;

  function updateGrid() {
    let pubs = filterPubs(PUBS, currentQuery);
    pubs = filterByArea(pubs, currentArea);
    if (showOpenOnly) pubs = pubs.filter(p => p.isOpenNow);
    pubs = currentSort === 'rating' ? sortByRating(pubs) : sortByCheapestPint(pubs);
    const grid = document.getElementById('pub-grid');
    if (grid) grid.innerHTML = renderPubCards(pubs);
  }

  const searchInput = document.getElementById('search-input');
  if (searchInput) {
    searchInput.addEventListener('input', e => {
      currentQuery = e.target.value;
      updateGrid();
    });
  }

  const filtersRow = document.getElementById('filters-row');
  if (filtersRow) {
    filtersRow.addEventListener('click', e => {
      const chip = e.target.closest('.filter-chip');
      if (!chip) return;

      // Reset active styles in same group
      const filter = chip.dataset.filter;
      const sort = chip.dataset.sort;
      const area = chip.dataset.area;

      if (filter === 'all') {
        showOpenOnly = false;
        currentArea = 'all';
      } else if (filter === 'open') {
        showOpenOnly = !showOpenOnly;
      } else if (sort) {
        currentSort = sort;
      } else if (area) {
        currentArea = currentArea === area ? 'all' : area;
      }

      // Toggle active class
      chip.classList.toggle('active');
      updateGrid();
    });
  }
}

/* ============================================================
   PUB DETAIL PAGE
   ============================================================ */
export function renderPubDetailPage({ id }) {
  const pub = PUBS.find(p => p.id === id);
  if (!pub) {
    return `
      <div style="text-align:center;padding:5rem 1rem">
        <div style="font-size:4rem">🍺</div>
        <h2 style="font-family:var(--font-display);margin:1rem 0">Pub not found</h2>
        <a href="/" class="btn btn-primary">Back to Home</a>
      </div>`;
  }

  const stars = renderStars(pub.rating);
  const cp = cheapestPint(pub);

  return `
    <div class="container">
      <div class="pub-detail__header">
        <div class="pub-detail__breadcrumb">
          <a href="/">Home</a> › ${escapeHtml(pub.name)}
        </div>
        <h1 class="pub-detail__name">${pub.emoji} ${escapeHtml(pub.name)}</h1>
        <div class="pub-detail__meta">
          <div class="star-rating">${stars}</div>
          <span>${pub.rating.toFixed(1)} (${pub.reviewCount} reviews)</span>
          <span>📍 ${escapeHtml(pub.address)}</span>
          <span class="badge ${pub.isOpenNow ? 'badge-green' : 'badge-neutral'}">
            ${pub.isOpenNow ? '🟢 Open Now' : '🔴 Closed'}
          </span>
          ${cp ? `<div class="price-tag"><span class="price-tag__currency">₹</span><span class="price-tag__amount">${cp.price.toFixed(0)}</span><span class="price-tag__unit">cheapest drink</span></div>` : ''}
        </div>
        <div class="pub-detail__actions">
          <button class="btn btn-primary" onclick="navigate('/rate/${pub.id}')">⭐ Rate This Pub</button>
          <button class="btn btn-outline" onclick="navigate('/update-price/${pub.id}')">💰 Update a Price</button>
          ${pub.website ? `<a href="${pub.website}" target="_blank" rel="noopener" class="btn btn-ghost">🔗 Website</a>` : ''}
        </div>
      </div>

      <div class="pub-detail__layout">
        <!-- Main column -->
        <div>
          <h2 class="section-title">🍺 Pint <span>Menu & Prices</span></h2>
          <div class="pint-list">
            ${pub.pints.map(pint => {
              const badge = priceBadge(pint.price);
              return `
                <div class="pint-row">
                  <div class="pint-row__info">
                    <div class="pint-row__name">${escapeHtml(pint.name)}
                      <span class="badge ${badge.cls}" style="margin-left:0.5rem">${badge.label}</span>
                    </div>
                    <div class="pint-row__meta">
                      <span>${escapeHtml(pint.type)}</span>
                      <span>${pint.volume}</span>
                      <span>✓ ${pint.verifiedCount} verified</span>
                    </div>
                  </div>
                  <div class="pint-row__price">
                    <div class="price-tag">
                      <span class="price-tag__currency">₹</span>
                      <span class="price-tag__amount">${pint.price.toFixed(0)}</span>
                    </div>
                    <div class="pint-row__updated">Updated ${relativeDate(pint.lastUpdated)}</div>
                  </div>
                </div>
              `;
            }).join('')}
          </div>

          <div class="divider"></div>

          <h2 class="section-title">💬 <span>Reviews</span></h2>
          ${pub.reviews.length
            ? pub.reviews.map(rev => `
              <div class="review-card">
                <div class="review-card__header">
                  <div class="review-card__author">
                    <div class="review-card__avatar">${getInitials(rev.userName)}</div>
                    <div>
                      <div class="review-card__name">${escapeHtml(rev.userName)}</div>
                      <div class="review-card__date">${relativeDate(rev.date)}</div>
                    </div>
                  </div>
                  <div class="star-rating">${renderStars(rev.rating)}</div>
                </div>
                <div class="review-card__text">${escapeHtml(rev.text)}</div>
              </div>
            `).join('')
            : `<div class="empty-state"><div class="empty-state__icon">💬</div>
               <div class="empty-state__title">No reviews yet</div>
               <div class="empty-state__desc">Be the first to review this pub.</div></div>`
          }
        </div>

        <!-- Sidebar -->
        <div>
          <div class="card" style="margin-bottom:var(--space-5)">
            <h3 style="font-family:var(--font-display);font-weight:800;margin-bottom:var(--space-4)">ℹ️ Info</h3>
            <div style="display:flex;flex-direction:column;gap:var(--space-3);font-size:var(--text-sm);color:var(--text-secondary)">
              <div>🏠 <strong>Area:</strong> ${escapeHtml(pub.area)}</div>
              <div>📞 <strong>Phone:</strong> ${pub.phone ? escapeHtml(pub.phone) : 'Not listed'}</div>
              <div>🕐 <strong>Hours:</strong><br/><span style="color:var(--text-muted)">${escapeHtml(pub.openHours)}</span></div>
              <div>🏷️ <strong>Tags:</strong><br/>
                ${pub.tags.map(t => `<span class="badge badge-neutral" style="margin:2px">${t}</span>`).join('')}
              </div>
            </div>
          </div>
          <button class="btn btn-outline" style="width:100%;margin-bottom:var(--space-3)"
            onclick="navigate('/update-price/${pub.id}')">
            💰 Update a Pint Price
          </button>
          <button class="btn btn-outline" style="width:100%"
            onclick="showToast('Added to favourites! ❤️', 'success')">
            ❤️ Add to Favourites
          </button>
        </div>
      </div>
    </div>
  `;
}

/* ============================================================
   UPDATE PRICE PAGE
   ============================================================ */
export function renderUpdatePricePage({ id }) {
  const pub = id ? PUBS.find(p => p.id === id) : null;

  return `
    <div class="update-price-page">
      <a href="${pub ? `/pubs/${pub.id}` : '/'}" style="font-size:var(--text-sm);color:var(--text-secondary)">← Back</a>
      <h1 class="update-price-page__title" style="margin-top:var(--space-4)">💰 Update a Pint Price</h1>
      <p class="update-price-page__subtitle">
        Help the community by submitting accurate, up-to-date prices.
        ${pub ? `You're updating prices for <strong>${escapeHtml(pub.name)}</strong>.` : ''}
      </p>

      <form id="price-update-form" class="card">
        ${!pub ? `
          <div class="form-group">
            <label class="form-label" for="pub-select">Select Pub</label>
            <select class="form-select" id="pub-select" name="pubId" required>
              <option value="">— Choose a pub —</option>
              ${PUBS.map(p => `<option value="${p.id}">${escapeHtml(p.name)} — ${escapeHtml(p.area)}</option>`).join('')}
            </select>
          </div>
        ` : `<input type="hidden" name="pubId" value="${pub.id}" />`}

        <div class="form-group">
          <label class="form-label" for="pint-name">Beer / Pint Name</label>
          <input class="form-input" id="pint-name" name="pintName" type="text"
            placeholder="e.g. Guinness, Heineken, Craft IPA" required />
        </div>

        <div class="form-group">
          <label class="form-label" for="pint-type">Beer Type</label>
          <select class="form-select" id="pint-type" name="pintType">
            <option value="Stout">Stout</option>
            <option value="Lager">Lager</option>
            <option value="Ale">Ale</option>
            <option value="Craft Ale" selected>Craft Ale</option>
            <option value="IPA">IPA</option>
            <option value="Cider">Cider</option>
            <option value="Other">Other</option>
          </select>
        </div>

        <div class="form-group">
          <label class="form-label" for="pint-price">Price You Paid (₹)</label>
          <input class="form-input" id="pint-price" name="price" type="number"
            step="1" min="50" max="2000" placeholder="e.g. 280" required />
        </div>

        <div class="form-group">
          <label class="form-label" for="pint-volume">Volume</label>
          <select class="form-select" id="pint-volume" name="volume">
            <option value="568ml">Pint (568ml)</option>
            <option value="500ml">500ml</option>
            <option value="330ml">Half Pint (330ml)</option>
          </select>
        </div>

        <div class="form-group">
          <label class="form-label" for="price-date">Date You Visited</label>
          <input class="form-input" id="price-date" name="date" type="date"
            value="${new Date().toISOString().split('T')[0]}" required />
        </div>

        <button type="submit" class="btn btn-primary" style="width:100%">
          Submit Price Update
        </button>
      </form>
    </div>
  `;
}

export function initUpdatePricePageEvents() {
  const form = document.getElementById('price-update-form');
  if (!form) return;
  form.addEventListener('submit', (e) => {
    e.preventDefault();
    showToast('✅ Price submitted! Thanks for keeping prices accurate.', 'success');
    setTimeout(() => navigate('/'), 1500);
  });
}

/* ============================================================
   RATE PAGE
   ============================================================ */
export function renderRatePage({ id }) {
  const pub = id ? PUBS.find(p => p.id === id) : null;

  return `
    <div class="update-price-page">
      <a href="${pub ? `/pubs/${pub.id}` : '/'}" style="font-size:var(--text-sm);color:var(--text-secondary)">← Back</a>
      <h1 class="update-price-page__title" style="margin-top:var(--space-4)">⭐ Rate a Pub or Pint</h1>
      <p class="update-price-page__subtitle">
        ${pub ? `Sharing your experience at <strong>${escapeHtml(pub.name)}</strong>.` : 'Share your experience.'}
      </p>

      <form id="rating-form" class="card">
        ${!pub ? `
          <div class="form-group">
            <label class="form-label">Select Pub</label>
            <select class="form-select" name="pubId" required>
              <option value="">— Choose a pub —</option>
              ${PUBS.map(p => `<option value="${p.id}">${escapeHtml(p.name)}</option>`).join('')}
            </select>
          </div>
        ` : `<input type="hidden" name="pubId" value="${pub.id}" />`}

        <div class="form-group">
          <label class="form-label">Overall Pub Rating</label>
          <div class="star-rating" id="pub-rating-stars" style="font-size:2rem">
            ${[1,2,3,4,5].map(i => `<span class="star interactive" data-star="${i}">★</span>`).join('')}
          </div>
          <input type="hidden" id="pub-rating-value" name="pubRating" value="" />
        </div>

        <div class="form-group">
          <label class="form-label" for="review-text">Your Review</label>
          <textarea class="form-textarea" id="review-text" name="review" rows="4"
            placeholder="Tell others about your visit — the vibe, the service, the pint quality…"></textarea>
        </div>

        <div class="divider"></div>

        <div class="form-group">
          <label class="form-label">Rate a Specific Pint (optional)</label>
          <input class="form-input" name="pintName" type="text"
            placeholder="e.g. Guinness" style="margin-bottom:var(--space-3)" />
          <div class="star-rating" id="pint-rating-stars" style="font-size:2rem">
            ${[1,2,3,4,5].map(i => `<span class="star interactive" data-star="${i}">★</span>`).join('')}
          </div>
          <input type="hidden" id="pint-rating-value" name="pintRating" value="" />
        </div>

        <button type="submit" class="btn btn-primary" style="width:100%">
          Submit Review
        </button>
      </form>
    </div>
  `;
}

export function initRatePageEvents() {
  function bindStars(containerId, hiddenInputId) {
    const container = document.getElementById(containerId);
    const input = document.getElementById(hiddenInputId);
    if (!container || !input) return;

    container.addEventListener('click', e => {
      const star = e.target.closest('.star');
      if (!star) return;
      const value = parseInt(star.dataset.star);
      input.value = value;
      container.querySelectorAll('.star').forEach((s, i) => {
        s.classList.toggle('filled', i < value);
      });
    });
  }

  bindStars('pub-rating-stars', 'pub-rating-value');
  bindStars('pint-rating-stars', 'pint-rating-value');

  const form = document.getElementById('rating-form');
  if (form) {
    form.addEventListener('submit', e => {
      e.preventDefault();
      showToast('⭐ Review submitted! Thank you!', 'success');
      setTimeout(() => navigate('/'), 1500);
    });
  }
}

/* ============================================================
   LEADERBOARD PAGE
   ============================================================ */
export function renderLeaderboardPage() {
  const cheapest = getCheapestPints();

  return `
    <div class="container">
      <div class="leaderboard-header">
        <h1 class="leaderboard-header__title">🏆 Cheapest Pints in the City</h1>
        <p style="color:var(--text-secondary)">Community-verified prices, updated daily.</p>
      </div>

      <div class="card">
        <table class="leaderboard-table">
          <thead>
            <tr>
              <th>#</th>
              <th>Pub</th>
              <th>Pint</th>
              <th>Type</th>
              <th>Price</th>
              <th>Updated</th>
            </tr>
          </thead>
          <tbody>
            ${cheapest.map(({ pub, pint }, i) => {
              const rankClass = i === 0 ? 'top-1' : i === 1 ? 'top-2' : i === 2 ? 'top-3' : '';
              return `
                <tr>
                  <td class="rank ${rankClass}">${i < 3 ? ['🥇','🥈','🥉'][i] : i + 1}</td>
                  <td class="pub-name" style="cursor:pointer" onclick="navigate('/pubs/${pub.id}')">
                    ${pub.emoji} ${escapeHtml(pub.name)}<br/>
                    <span style="font-size:var(--text-xs);color:var(--text-muted)">${escapeHtml(pub.area)}</span>
                  </td>
                  <td>${escapeHtml(pint.name)}</td>
                  <td><span class="badge badge-neutral">${escapeHtml(pint.type)}</span></td>
                  <td>
                    <div class="price-tag ${pint.price < 280 ? 'price-tag--cheap' : ''}">
                      <span class="price-tag__currency">₹</span>
                      <span class="price-tag__amount">${pint.price.toFixed(0)}</span>
                    </div>
                  </td>
                  <td style="color:var(--text-muted)">${relativeDate(pint.lastUpdated)}</td>
                </tr>
              `;
            }).join('')}
          </tbody>
        </table>
      </div>
    </div>
  `;
}

/* ============================================================
   PROFILE PAGE (demo)
   ============================================================ */
export function renderProfilePage() {
  const user = USERS[0]; // demo: show first user

  return `
    <div class="container">
      <div class="profile-header">
        <div class="profile-avatar">${user.initials}</div>
        <div class="profile-info">
          <div class="profile-info__name">${escapeHtml(user.name)}</div>
          <div style="color:var(--text-secondary);font-size:var(--text-sm);margin-bottom:var(--space-3)">
            @${escapeHtml(user.username)} · Member since ${relativeDate(user.joinedDate)}
          </div>
          <div class="profile-info__stats">
            <div class="profile-stat">
              <div class="profile-stat__num">${user.reviewCount}</div>
              <div class="profile-stat__label">Reviews</div>
            </div>
            <div class="profile-stat">
              <div class="profile-stat__num">${user.priceUpdateCount}</div>
              <div class="profile-stat__label">Price Updates</div>
            </div>
            <div class="profile-stat">
              <div class="profile-stat__num">${user.favourites.length}</div>
              <div class="profile-stat__label">Favourites</div>
            </div>
          </div>
        </div>
      </div>

      <div class="divider"></div>

      <h2 class="section-title">🏅 Badges</h2>
      ${user.badges.length
        ? `<div style="display:flex;gap:var(--space-3);flex-wrap:wrap;margin-bottom:var(--space-8)">
            ${user.badges.map(b => `<span class="badge badge-amber">🏅 ${b.replace(/-/g,' ')}</span>`).join('')}
           </div>`
        : `<p style="color:var(--text-muted);margin-bottom:var(--space-8)">No badges yet — start reviewing!</p>`
      }

      <h2 class="section-title">❤️ Favourite <span>Pubs</span></h2>
      <div class="pub-grid">
        ${user.favourites.map(pubId => {
          const pub = PUBS.find(p => p.id === pubId);
          if (!pub) return '';
          const cp = cheapestPint(pub);
          return `
            <div class="pub-card" onclick="navigate('/pubs/${pub.id}')">
              <div class="pub-card__image-placeholder">${pub.emoji}</div>
              <div class="pub-card__body">
                <div class="pub-card__name">${escapeHtml(pub.name)}</div>
                <div class="pub-card__address">📍 ${escapeHtml(pub.address)}</div>
                ${cp ? `<div class="price-tag" style="margin-top:var(--space-3)">
                  <span class="price-tag__currency">₹</span>
                  <span class="price-tag__amount">${cp.price.toFixed(0)}</span>
                  <span class="price-tag__unit">/ drink</span>
                </div>` : ''}
              </div>
            </div>
          `;
        }).join('')}
      </div>
    </div>
  `;
}
