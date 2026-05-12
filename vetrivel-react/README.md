# Vetrivel Developers — React App

Pixel-perfect React rebuild of vetriveldevelopers.com (Houzez WordPress theme).

## Quick Start

```bash
# 1. Install dependencies
npm install

# 2. Start development server
npm run dev
# Opens at http://localhost:3000

# 3. Build for production
npm run build

# 4. Preview production build
npm run preview
```

## Project Structure

```
vetrivel-react/
├── index.html                  Entry point
├── vite.config.js              Vite config
├── package.json
├── public/
│   ├── fonts/
│   │   └── houzez-iconfont.ttf Custom icon font
│   └── images/                 All site images (15 files)
│       ├── logo.jpeg
│       ├── logo-footer.webp
│       ├── hero-bg.png
│       ├── prop1-6.jpg         Property card images
│       └── cat-*.jpg           Category images
└── src/
    ├── App.jsx                 Router + layout shell
    ├── main.jsx                React entry point
    ├── styles/
    │   └── global.css          Theme variables, base styles
    ├── data/
    │   └── siteData.js         All static content (extracted from site)
    ├── components/
    │   ├── Navbar.jsx/.css     Desktop + mobile header with sticky nav
    │   ├── Footer.jsx/.css     4-column footer with map embed
    │   ├── HeroSection.jsx     Hero banner + WhatsApp contact form
    │   ├── SearchBar.jsx       Property search with filters
    │   ├── PropertyCard.jsx    Individual property card with hover tools
    │   ├── PropertyGrid.jsx    Grid with Load More button
    │   ├── AreaConverter.jsx   Unit converter (acre/cent/sqft/sqm/hectare/ground)
    │   ├── CounterSection.jsx  Animated stat counters (IntersectionObserver)
    │   ├── WhyChooseUs.jsx     6-feature grid section
    │   ├── PropertyCategories  6-tile category grid
    │   ├── ContactForm.jsx     Property enquiry form
    │   ├── SellPopup.jsx       3-step WhatsApp seller popup
    │   └── BackToTop.jsx       Scroll-to-top button
    └── pages/
        ├── Home.jsx            Homepage (all sections assembled)
        ├── Properties.jsx      Listing page with sort/filter
        ├── PropertyDetail.jsx  Single property page + sidebar
        ├── About.jsx           About us page
        ├── Contact.jsx         Contact form + map
        └── NotFound.jsx        404 page
```

## Pages & Routes

| Route | Page |
|---|---|
| `/` | Homepage |
| `/properties` | All properties |
| `/property/:slug` | Property detail |
| `/property-type/:type` | Filtered by type |
| `/about` | About Us |
| `/contact` | Contact |
| `*` | 404 Not Found |

## Features Implemented

- ✅ Sticky header with transparent-to-solid scroll
- ✅ Mobile hamburger menu (offcanvas drawer)
- ✅ Hero section with background image + contact form
- ✅ Property search bar with location/area/status/price filters
- ✅ Property cards with hover animations, like/compare buttons
- ✅ Load More pagination
- ✅ Area unit converter (6 units with swap + history)
- ✅ Animated stat counters triggered on scroll
- ✅ 6-feature "Why Choose Us" grid
- ✅ Property category tiles with hover overlay
- ✅ Contact form section
- ✅ 3-step sell popup (Owner/Agent/Builder → purpose → details) → WhatsApp
- ✅ localStorage data pass to property submission page
- ✅ Full property detail page with gallery, features, map, enquiry sidebar
- ✅ Properties listing page with sort (featured/price) + status filter
- ✅ 4-column footer with contact info + embedded Google Map
- ✅ Back-to-top button
- ✅ React Router v6 with scroll-to-top on navigation
- ✅ Responsive (mobile/tablet/desktop)
- ✅ All original brand colors (#004274, #00aeff, #ff6e00)
- ✅ Original fonts (Roboto, Lora, Plus Jakarta Sans)

## Brand Colors

| Variable | Hex | Usage |
|---|---|---|
| `--primary` | `#00aeff` | Buttons, links, accents |
| `--primary-dark` | `#004274` | Header, footer top |
| `--primary-darker` | `#00335A` | Footer bottom |
| `--accent` | `#ff6e00` | Search button |
| `--secondary` | `#28a745` | Secondary buttons |

## Future Node.js + MongoDB Integration

The project is structured for easy API integration:

1. Replace `src/data/siteData.js` static arrays with API calls
2. Add `src/api/` folder with Axios/fetch service functions
3. Connect forms to POST endpoints instead of WhatsApp links
4. Add auth context for agent/admin dashboard

```js
// Example: src/api/properties.js
export const getProperties = () => fetch('/api/properties').then(r => r.json())
export const getProperty = (id) => fetch(`/api/properties/${id}`).then(r => r.json())
export const submitEnquiry = (data) => fetch('/api/enquiries', { method: 'POST', body: JSON.stringify(data) })
```
