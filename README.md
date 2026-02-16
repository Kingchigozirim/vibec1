# Product Showcase Gallery

A responsive 3-card product gallery built using pure HTML, CSS, and JavaScript.

## Features

- 3 animated product cards
- Smooth hover effects
- Light/Dark theme toggle
- CSS variable-based theming
- Fade-in animation on page load
- Responsive layout using Flexbox
- No frameworks used

---

## Technologies Used

- HTML5
- CSS3 (Flexbox, Variables, Transitions, Keyframes)
- Vanilla JavaScript (DOM manipulation)

---

## How Theme Switching Works

1. CSS Variables define colors inside `:root`
2. When the `dark` class is added to `<body>`, variables are overridden
3. JavaScript toggles the `dark` class using:

```js
document.body.classList.toggle("dark");
