# 🍛 Bhojanam AI

A lightweight web app that connects local food vendors (street stalls, home kitchens, dhabas, sweet shops, tiffin services) with hungry customers, listing each vendor's menu with prices.

## Features
- Vendor listing with menus, prices, area, rating and timings
- Plain-language search ("cheap veg thali under 100") that understands budget, veg/non-veg and dish keywords
- Filters (veg / non-veg, max price, area) and sorting (rating, cheapest, name)
- Vendor registration form (saved in the browser via `localStorage`)
- Responsive layout with automatic light/dark theme

## Run locally
No build step needed. Open `index.html` in a browser, or serve the folder:

```bash
python3 -m http.server 8000
# visit http://localhost:8000
```

## Project structure
```
index.html   page markup
style.css    styling and theme
data.js      sample vendor data
app.js       rendering, filters, assistant logic, registration
```

## Deploy on GitHub Pages
1. Push this folder to a GitHub repository.
2. Go to **Settings → Pages**, choose the `main` branch and `/ (root)`, and save.
3. Your site will be live at `https://<username>.github.io/<repo>/`.

## Roadmap
- Shared backend (Firebase / Supabase) so vendor listings are visible to everyone
- Order and WhatsApp buttons
- Location-based "near me" results
- LLM-powered search and recommendations

## License
MIT
