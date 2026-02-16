/* ================================
   THEME TOGGLE FUNCTIONALITY
================================ */

// Select the toggle button
const toggleBtn = document.getElementById("themeToggle");

// Add click event listener
toggleBtn.addEventListener("click", () => {

  // Toggle the "dark" class on <body>
  // If it exists → remove it
  // If it doesn't exist → add it
  document.body.classList.toggle("dark");

});