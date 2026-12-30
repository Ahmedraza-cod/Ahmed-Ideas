
const menuBtn = document.querySelector(".menu-toggle");
const navMenu = document.querySelector(".ha");

menuBtn.addEventListener("click", () => {

    navMenu.classList.toggle("active");

    const isOpen = navMenu.classList.contains("active");

    menuBtn.textContent = isOpen ? "✕" : "☰";

    menuBtn.setAttribute("aria-expanded", isOpen);

});
