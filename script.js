const enterButton = document.getElementById("enterButton");
const memories = document.getElementById("memories");

enterButton.addEventListener("click", () => {
  document.body.classList.add("show-memories");
  memories.setAttribute("aria-hidden", "false");
  document.body.style.overflow = "hidden";
});

// Keep the second scene as a single-screen composition. On very small displays,
// the scene itself can scroll internally rather than moving the opening page.
document.querySelectorAll(".photo img").forEach((img) => {
  img.addEventListener("error", () => {
    img.alt = "Image could not be loaded. Keep the assets folder beside index.html.";
    img.style.objectFit = "contain";
    img.style.padding = "12px";
    img.style.background = "#f6e7ed";
  });
});
