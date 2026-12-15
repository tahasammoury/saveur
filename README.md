# 🍽️ Saveur — Modern Fine Dining Restaurant Website

![HTML5](https://img.shields.io/badge/HTML5-E34F26?logo=html5&logoColor=white)
![CSS3](https://img.shields.io/badge/CSS3-1572B6?logo=css3&logoColor=white)
![JavaScript](https://img.shields.io/badge/JavaScript-Vanilla-F7DF1E?logo=javascript&logoColor=black)
![Responsive](https://img.shields.io/badge/Design-Responsive-2EA44F)

**Saveur** is a responsive fine-dining restaurant landing page built with **HTML5, CSS3, and vanilla JavaScript** (zero build tools or JS frameworks), featuring a dynamic category-tabbed menu, photo gallery lightbox, guest testimonial carousel, and table reservation interface.

---

## Features

- **Dynamic Tabbed Menu:** Interactive tabs for **Starters**, **Main Courses**, **Desserts**, and **Drinks** rendered dynamically from JavaScript with dish imagery, descriptions, pricing, and *Chef's Choice* / *Signature* badges
- **Photo Gallery & Lightbox Modal:** 6-tile culinary & ambiance gallery with hover overlays and click-to-expand modal view
- **Guest Testimonials Carousel:** Multi-slide review slider with star ratings, previous/next controls, and clickable indicator dots
- **Table Reservation & Contact Section:** Booking form (name, email, date, time, guest count, and special requests) alongside location, opening hours, and reservation details
- **Polished Navigation & UX:** Sticky scroll-aware navbar, responsive mobile hamburger menu, smooth anchor scrolling, scroll-to-top button, newsletter signup footer, and Google Fonts (`Playfair Display` + `Poppins`) + Font Awesome icons

---

## Project Structure

```text
saveur/
├── index.html     # Semantic page sections (Hero, About, Menu, Gallery, Testimonials, Contact, Footer)
├── styles.css     # Responsive layout, typography, animations & modal styling
└── script.js      # Dynamic menu rendering, gallery lightbox, testimonial slider & scroll behavior
```

---

## Getting Started

No dependencies or build step required.

### Option 1: Open Directly
1. Clone the repository:
   ```bash
   git clone https://github.com/tahasammoury/saveur.git
   cd saveur
   ```
2. Open `index.html` in your web browser.

### Option 2: Run with a Local Server
```bash
python -m http.server 8080
```
Then open http://localhost:8080.

### Deploy on GitHub Pages
1. Open **Settings → Pages** in this repository.
2. Under **Build and deployment**, select **Deploy from a branch** → `main` → `/ (root)` and click **Save**.
