# HomeSoul - Minimalist Sustainable Decor Catalog

This is a **Frontend-Only Full Stack Development Internship Project 1** built to showcase modern web design fundamentals, clean semantic markup, custom responsive CSS (Grid & Flexbox), and interactive accessibility features using Vanilla JavaScript.

## 🌿 Project Concept
**HomeSoul** is a curated, boutique catalog for sustainable interior decor. The website presents a premium, warm, minimal design aesthetic inspired by 2025 UI/UX trends.

---

## 🎨 Color Palette & Typography
Adhering strictly to constraints to convey quality and trust:
*   **Moonlit Grey (`#F2F0EA`) [70%]:** Generous white space canvas.
*   **Mocha Mousse (`#A5866F`) [25%]:** Earthy warmth used for buttons, links, borders, and main interactions.
*   **Ethereal Blue (`#A0D4E0`) [5%]:** Used strictly for micro-accent highlights and badges.
*   **Headings:** *Inter* font family (Weights: 400, 500, 600)
*   **Body Text:** *Open Sans* font family (Weights: 400, 600)

---

## ✨ Features
1.  **Fully Responsive Design:** Adapts smoothly across Mobile, Tablet (768px+), and Desktop (1024px+) viewports using CSS Grid, Flexbox, and `clamp()` typography.
2.  **Interactive Product Filters:** Dynamic filtering of catalog items by category (Furniture, Lighting, Accessories) without page refreshes, managed via clean DOM updates.
3.  **Accessible Detail Overlay Modal:** Displays detailed specifications and environmental impacts of products. Keyboard accessible (closes on `Escape`, retains screen scroll locks, traps accessibility focuses).
4.  **Real-Time Form Validation:** Accessible consultation booking form validating inputs (Name, Email, Selection, Textarea) live on blur and upon form submission, providing semantic success feedback.
5.  **SEO Optimized & Accessible:** Standard headings hierarchy (one `<h1>`), description meta tags, skiplinks, visible focus states, explicitly bound form labels, and semantic HTML5 structural layout elements.

---

## 📂 Folder Structure
```text
/
├── index.html          # Semantic HTML markup
├── README.md           # Project documentation
├── css/
│   ├── style.css       # Core design system and mobile-first styles
│   └── responsive.css  # Screen size media queries overrides (Tablet & Desktop)
├── js/
│   └── script.js       # Dynamic filter, modal dialog & form validation logic
└── assets/
    └── images/         # Premium generated interior decor visual assets
        ├── hero-home.jpg
        ├── oak-stool.jpg
        ├── brass-lamp.jpg
        ├── clay-vase.jpg
        ├── linen-cushion.jpg
        ├── rattan-basket.jpg
        └── artisan-wood.jpg
```

---

## 💻 Tech Stack
*   **HTML5:** Semantic structure (`header`, `nav`, `main`, `section`, `article`, `footer`).
*   **CSS3:** Vanilla variables, Flexbox alignments, CSS Grid catalog, min-width media queries.
*   **JavaScript:** ES6 Vanilla JavaScript DOM queries, listeners, and validations.

---

## 🚀 How to Run Locally
1.  Open the workspace folder on your local machine.
2.  Double-click `index.html` to open it in any web browser, or use a local dev server (e.g., Live Server extension in VS Code).
3.  No compile steps or package installations are required!
