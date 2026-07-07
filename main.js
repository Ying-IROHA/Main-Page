const year = document.querySelector("[data-current-year]");

if (year) {
  year.textContent = new Date().getFullYear();
}

document.querySelectorAll(".is-empty").forEach((link) => {
  link.addEventListener("click", (event) => {
    event.preventDefault();
  });
});
