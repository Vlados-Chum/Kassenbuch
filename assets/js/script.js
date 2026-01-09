"use strict";

// POPUP

document.addEventListener("DOMContentLoaded", () => {
  const popup = document.getElementById("popup");
  if (!popup) return;

  const OPEN_CLASS = "popup-visible";

  const openPopup = () => popup.classList.add(OPEN_CLASS);
  const closePopup = () => popup.classList.remove(OPEN_CLASS);

  popup.classList.remove(OPEN_CLASS);

  const timerId = setTimeout(openPopup, 20000);

  const crossBtn = popup.querySelector(".popup__cross");
  if (crossBtn) {
    crossBtn.addEventListener("click", (e) => {
      e.preventDefault();
      clearTimeout(timerId);
      closePopup();
    });
  }
});


// OUTLINE the chosen column
const softwareTableItems = document.querySelectorAll(".table__item");

softwareTableItems.forEach((item) => {
  item.addEventListener("click", (e) => {
    if (e.target.tagName === "A") return; // Ignore clicks on links

    if (e.target.dataset.column || e.target.closest("[data-column]")) {
      const column =
        e.target.dataset.column ||
        e.target.closest("[data-column]").dataset.column;

      item.classList.add("active");

      softwareTableItems.forEach((el) => {
        if (el !== item && el.dataset.column === column) {
          el.classList.add("active");
        } else if (el !== item) {
          el.classList.remove("active");
        }
      });
    }
  });
});

// BRUSH even rows
document.querySelectorAll('.table .table__item').forEach((el, i) => {
  const posInTen = i % 10; // 0..9
  if (posInTen < 5) el.classList.add('brush');
});

