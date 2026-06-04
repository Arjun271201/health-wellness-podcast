# 🎙️ VitaWell – Health & Wellness Podcast Page

A fully responsive React application for a Health & Wellness Podcast platform.

---

## 📁 Project Structure

```
health-wellness-podcast/
├── public/
│   └── index.html
├── src/
│   ├── components/
│   │   ├── Navbar.jsx        # Sticky nav + mobile hamburger
│   │   ├── Navbar.css
│   │   ├── Hero.jsx          # Hero banner with CTA buttons
│   │   ├── Hero.css
│   │   ├── PodcastGrid.jsx   # Responsive 3-col grid + View All
│   │   ├── PodcastGrid.css
│   │   ├── PodcastCard.jsx   # Individual podcast card
│   │   ├── PodcastCard.css
│   │   ├── Footer.jsx        # Multi-column footer
│   │   └── Footer.css
│   ├── data/
│   │   └── podcasts.json     # All podcast data source (JSON)
│   ├── App.jsx
│   ├── App.css               # Global styles + CSS variables
│   └── index.js
├── package.json
└── README.md
```

---

## 🚀 How to Run

```bash
# Step 1 – Install dependencies
npm install

# Step 2 – Start development server
npm start
# Opens at http://localhost:3000

# Step 3 – Production build
npm run build
```

---

## 📦 Dependencies

| Package | Version | Purpose |
|---|---|---|
| `react` | ^18.2.0 | Core UI library |
| `react-dom` | ^18.2.0 | DOM rendering |
| `react-scripts` | 5.0.1 | Build toolchain (CRA) |

**External (CDN):**
- Google Fonts: `Nunito` (body + headings)

---

## 🎨 Color Palette

| Purpose | Color Name | Hex |
|---|---|---|
| Primary | Sage Green | `#7CB342` |
| Secondary | Teal | `#26A69A` |
| Background | Soft White | `#F8FAF8` |
| Card Background | White | `#FFFFFF` |
| Card Border | Light Gray | `#E5E7EB` |
| Text | Dark Gray | `#333333` |
| Accent | Light Mint | `#DFF5E1` |

---

## 🗂️ Data Source

All data is in `src/data/podcasts.json`. Each entry:

```json
{
  "id": 1,
  "date": "12-09-2024",
  "title": "The Mindful Living Show",
  "description": "...",
  "image": "https://...",
  "category": "Mindfulness"
}
```

To add podcasts → just append to the JSON. No component changes needed.

---

## ✨ Additional Features

1. **Responsive Hamburger Menu** – Mobile nav toggle
2. **Hero Badge** – "New Episodes Every Week" pill
3. **Dual CTA Buttons** – Primary + outlined secondary
4. **Floating Hero Animation** – CSS keyframe float effect
5. **Blob Background** – Soft gradient behind hero image
6. **Category Badge** – Color pill on each card image
7. **Hover Animations** – Card lift + image zoom
8. **View All Button** – Shows 9 first, expands to all
9. **CSS Variables** – All colors managed via `:root` vars
10. **Google Fonts (Nunito)** – Clean, modern wellness feel

---

*Built as a Health & Wellness Podcast page inspired by the Animal Planet prototype layout.*
