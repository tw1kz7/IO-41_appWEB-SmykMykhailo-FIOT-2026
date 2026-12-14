document.addEventListener("DOMContentLoaded", () => {
    const burgerBtn = document.getElementById("burgerBtn");
    const mainNav = document.getElementById("mainNav");
    const navLinks = document.querySelectorAll(".nav-list a");

    if (burgerBtn && mainNav) {
        burgerBtn.addEventListener("click", () => {
            const isOpen = mainNav.classList.toggle("is-open");
            burgerBtn.classList.toggle("is-open", isOpen);
            burgerBtn.setAttribute("aria-expanded", String(isOpen));
        });

        navLinks.forEach((link) => {
            link.addEventListener("click", () => {
                mainNav.classList.remove("is-open");
                burgerBtn.classList.remove("is-open");
                burgerBtn.setAttribute("aria-expanded", "false");
            });
        });
    }
});