# 🍺 Beer Mate

> Find the cheapest pint in town, rate your local pubs, and keep prices up to date — all in one app.

![Beer Mate Banner](public/assets/banner.png)

## Table of Contents

- [Overview](#overview)
- [Features](#features)
- [Tech Stack](#tech-stack)
- [Project Structure](#project-structure)
- [Getting Started](#getting-started)
- [Usage](#usage)
- [API Reference](#api-reference)
- [Contributing](#contributing)
- [License](#license)

---

## Overview

**Beer Mate** is a community-driven web application that helps beer lovers find the best pint deals around their city. Users can browse pubs, compare pint prices, submit ratings, and keep pricing information current — crowdsourced by the community.

---

## Features

### 🔍 Discover
- **Search & Filter** pubs by location, price range, beer type, or rating
- **Interactive Map** view of pubs in your area
- **Price Comparison** — see cheapest pints ranked across the city
- **Trending Pubs** — surface the most popular spots right now

### ⭐ Rate
- Rate **pubs** (atmosphere, cleanliness, service, value)
- Rate individual **pints** (taste, quality, value for money)
- Write **reviews** and tips
- Upload **photos** of your pint & visit

### 💰 Update Prices
- Submit current pint prices at any pub
- Flag **outdated** or **incorrect** prices
- Price **history tracking** — see how prices change over time
- **Verified prices** — community-voted accuracy badges

### 👤 User Accounts
- Personal profile with visit history and reviews
- Favourite pubs list
- Contribution leaderboard
- Badges & achievements for active contributors

---

## Tech Stack

| Layer        | Technology                |
|--------------|---------------------------|
| Frontend     | HTML5, CSS3, JavaScript   |
| Styling      | Vanilla CSS (custom design system) |
| Routing      | Client-side SPA routing   |
| Data (dev)   | JSON mock data            |
| Backend (TBD)| Node.js + Express         |
| Database (TBD)| PostgreSQL / MongoDB      |
| Maps         | Leaflet.js / Google Maps API |
| Auth (TBD)   | JWT / OAuth2              |

---

## Project Structure

```
beer-mate/
├── public/
│   ├── index.html              # App entry point
│   ├── favicon.ico
│   └── assets/
│       ├── banner.png
│       └── icons/
├── src/
│   ├── main.js                 # App bootstrap & SPA router
│   ├── components/             # Reusable UI components
│   │   ├── Navbar.js
│   │   ├── PubCard.js
│   │   ├── PintCard.js
│   │   ├── StarRating.js
│   │   ├── PriceTag.js
│   │   ├── SearchBar.js
│   │   ├── FilterPanel.js
│   │   └── Modal.js
│   ├── pages/                  # Page-level views
│   │   ├── HomePage.js         # Search + browse pubs
│   │   ├── PubDetailPage.js    # Pub info, pints, reviews
│   │   ├── UpdatePricePage.js  # Submit / update pint prices
│   │   ├── RatingsPage.js      # Rate a pub or pint
│   │   ├── LeaderboardPage.js  # Cheapest pints in city
│   │   └── ProfilePage.js      # User profile & history
│   ├── data/
│   │   ├── pubs.js             # Mock pub + pint data
│   │   └── users.js            # Mock user data
│   ├── utils/
│   │   ├── helpers.js          # Formatting, filtering utils
│   │   ├── router.js           # SPA client-side router
│   │   └── api.js              # API abstraction layer
│   └── styles/
│       ├── index.css           # Global styles & design tokens
│       ├── components.css      # Component-level styles
│       └── pages.css           # Page-level styles
├── .gitignore
├── package.json
└── README.md
```

---

## Getting Started

### Prerequisites

- [Node.js](https://nodejs.org/) >= 18.x
- npm >= 9.x

### Installation

```bash
# Clone the repo
git clone https://github.com/yourusername/beer-mate.git
cd beer-mate

# Install dependencies
npm install

# Start development server
npm run dev
```

The app will be available at `http://localhost:3000`.

### Environment Variables

Create a `.env` file in the root:

```env
# App
VITE_APP_NAME=Beer Mate
VITE_APP_URL=http://localhost:3000

# Maps API (optional in dev — uses mock coords)
VITE_MAPS_API_KEY=your_google_maps_api_key

# Backend API (optional in dev — uses mock data)
VITE_API_BASE_URL=http://localhost:8080/api/v1
```

---

## Usage

### Finding Cheap Pints

1. Open the app — you'll see a list of nearby pubs sorted by cheapest pint
2. Use the **search bar** to find pubs by name or area
3. Apply **filters**: price range, beer type, rating, open now
4. Tap a pub card to see full details and pint menu

### Rating a Pub or Pint

1. Open a pub's detail page
2. Click **"Rate This Pub"** or **"Rate This Pint"**
3. Select your star rating and write an optional review
4. Submit — your rating becomes immediately visible

### Updating a Price

1. Open a pub's detail page
2. Click **"Update Price"** next to the pint
3. Enter the current price you paid and the date
4. Submit — the price is flagged for community verification

---

## API Reference

> **Note:** The backend API is not yet implemented. The app currently uses mock JSON data. The API design below reflects the planned REST endpoints.

### Pubs

| Method | Endpoint               | Description              |
|--------|------------------------|--------------------------|
| GET    | `/api/v1/pubs`         | List all pubs            |
| GET    | `/api/v1/pubs/:id`     | Get a single pub         |
| POST   | `/api/v1/pubs`         | Add a new pub            |
| PUT    | `/api/v1/pubs/:id`     | Update pub info          |

### Pints / Prices

| Method | Endpoint                          | Description                     |
|--------|-----------------------------------|---------------------------------|
| GET    | `/api/v1/pubs/:id/pints`          | Get pints for a pub             |
| POST   | `/api/v1/pubs/:id/pints`          | Add a pint to a pub             |
| POST   | `/api/v1/pubs/:id/pints/:pintId/prices` | Submit a new price         |
| GET    | `/api/v1/pints/cheapest`          | Get cheapest pints city-wide    |

### Ratings & Reviews

| Method | Endpoint                            | Description               |
|--------|-------------------------------------|---------------------------|
| GET    | `/api/v1/pubs/:id/reviews`          | Get pub reviews           |
| POST   | `/api/v1/pubs/:id/reviews`          | Add a pub review          |
| POST   | `/api/v1/pubs/:id/pints/:pintId/reviews` | Add a pint review    |

### Users

| Method | Endpoint               | Description              |
|--------|------------------------|--------------------------|
| POST   | `/api/v1/auth/register`| Register a new user      |
| POST   | `/api/v1/auth/login`   | Login                    |
| GET    | `/api/v1/users/:id`    | Get user profile         |

---

## Contributing

Contributions are welcome! Here's how:

1. Fork the repo
2. Create a feature branch: `git checkout -b feature/my-feature`
3. Commit your changes: `git commit -m "feat: add my feature"`
4. Push and open a Pull Request

Please follow the [Conventional Commits](https://www.conventionalcommits.org/) standard.

---

## License

MIT © Beer Mate Contributors