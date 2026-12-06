
<div align="center">

# 🍛 Bhojanam AI

**Discover local food vendors and compare their prices, all in one place.**

[Live Demo](https://your-username.github.io/bhojanam-ai/) · [Report a Bug](https://github.com/your-username/bhojanam-ai/issues) · [Request a Feature](https://github.com/your-username/bhojanam-ai/issues)

![HTML5](https://img.shields.io/badge/HTML5-E34F26?logo=html5&logoColor=white)
![CSS3](https://img.shields.io/badge/CSS3-1572B6?logo=css3&logoColor=white)
![JavaScript](https://img.shields.io/badge/JavaScript-F7DF1E?logo=javascript&logoColor=black)
![License](https://img.shields.io/badge/License-MIT-green)

</div>

---

## 📖 About

Bhojanam AI connects local food vendors with people looking for affordable, fresh meals. Street stalls, home kitchens, dhabas, sweet shops and tiffin services can list their menus with prices, and customers can search, filter and compare them easily.

Many small vendors have no online presence, and customers often don't know what's available or what it costs nearby. Bhojanam AI aims to fix that with a simple, fast and free platform.

## ✨ Features

- 🏪 **Vendor listings** with menus, prices, area, ratings and timings
- 🤖 **Smart search** that understands plain language, such as "cheap veg thali under 100"
- 🥗 **Veg / non-veg indicators** on every dish
- 🔍 **Filters and sorting** by diet, maximum price, area, rating and cheapest first
- 📝 **Vendor registration** form to add a new stall or kitchen instantly
- 🌗 **Light and dark mode** that follows your device theme
- 📱 **Fully responsive** and works on phones, tablets and desktops
- ⚡ **No build step or dependencies**, just plain HTML, CSS and JavaScript

## 🛠️ Tech Stack

| Layer | Technology |
|-------|-----------|
| Markup | HTML5 |
| Styling | CSS3 (custom properties, grid, flexbox) |
| Logic | Vanilla JavaScript (ES6) |
| Storage | Browser `localStorage` |

## 📁 Project Structure

```
bhojanam-ai/
├── index.html    # Page markup
├── style.css     # Styling and theming
├── data.js       # Sample vendor data
├── app.js        # Rendering, filters, smart search, registration
├── README.md
└── LICENSE
```

## 🚀 Getting Started

### Run locally

```bash
# 1. Clone the repository
git clone https://github.com/your-username/bhojanam-ai.git

# 2. Move into the folder
cd bhojanam-ai

# 3. Open index.html in your browser
# or serve it locally:
python3 -m http.server 8000
```

Then visit `http://localhost:8000`.

### Deploy on GitHub Pages

1. Push the project to GitHub.
2. Go to **Settings → Pages**.
3. Select the `main` branch and `/ (root)`, then click **Save**.
4. Your site will be live at `https://your-username.github.io/bhojanam-ai/`.

## 💡 How to Use

1. **Browse** the vendor cards to see menus and prices.
2. **Ask** in the search box, for example *"best chaat"* or *"non-veg under 150"*.
3. **Filter** by veg or non-veg, maximum price or area.
4. **Register** your own stall with the *Register vendor* button. Enter one item per line:

```
Chole Bhature - 70
Paneer Roll - 90 - veg
Egg Roll - 60 - nonveg
```

## ⚠️ Current Limitations

- Sample vendor data is for demonstration only.
- Vendors you register are stored in your own browser and are not shared with other users.
- The smart search uses keyword and budget matching, not a large language model.

## 🗺️ Roadmap

- [ ] Shared backend (Firebase or Supabase) so all vendors are visible to everyone
- [ ] Vendor login and menu management
- [ ] Order and WhatsApp buttons
- [ ] Location-based "near me" results with maps
- [ ] LLM-powered search and recommendations
- [ ] Customer ratings and reviews
- [ ] Multi-language support (Hindi and regional languages)

## 🤝 Contributing

Contributions are welcome!

1. Fork the project
2. Create your branch: `git checkout -b feature/amazing-feature`
3. Commit your changes: `git commit -m "Add amazing feature"`
4. Push to the branch: `git push origin feature/amazing-feature`
5. Open a Pull Request

## 📄 License

Distributed under the MIT License. See `LICENSE` for details.

## 👤 Author

**Varchasva Vimal Singh**
GitHub: [varchasvavimalsingh31](https://github.com/varchasvavimalsingh31-hub)

---

<div align="center">

If you like this project, please give it a ⭐

</div>
