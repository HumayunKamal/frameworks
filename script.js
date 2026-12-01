const menuToggle = document.querySelector(".menu-toggle");
const navLinks = document.querySelector(".navLinks");
const dropdown = document.querySelector(".dropDown");
const dropdownToggle = document.querySelector(".dropDown-title");

function closeMenus() {
    menuToggle?.classList.remove("is-open");
    navLinks?.classList.remove("is-open");
    menuToggle?.setAttribute("aria-expanded", "false");
    menuToggle?.setAttribute("aria-label", "Open menu");
    dropdown?.classList.remove("is-open");
    dropdownToggle?.setAttribute("aria-expanded", "false");
}

document.addEventListener("click", (event) => {
    const target = event.target;
    if (!(target instanceof Element)) return;

    if (target.closest(".menu-toggle")) {
        const isOpen = menuToggle.classList.toggle("is-open");
        navLinks?.classList.toggle("is-open", isOpen);
        menuToggle.setAttribute("aria-expanded", String(isOpen));
        menuToggle.setAttribute("aria-label", isOpen ? "Close menu" : "Open menu");
    }
    else if (target.closest(".dropDown-title")) {
        const isOpen = dropdown.classList.toggle("is-open");
        dropdownToggle.setAttribute("aria-expanded", String(isOpen));
    }
    else if (target.closest(".navLinks a")) {
        document.querySelectorAll(".navLinks a").forEach((link) => {
            link.classList.toggle("is-active", link === target.closest(".navLinks a"));
            if (link.classList.contains("is-active")) link.setAttribute("aria-current", "page");
            else link.removeAttribute("aria-current");
        });
        closeMenus();
    }
    else {
        if (!dropdown?.contains(target)) closeMenus();
        else return;

        if (!navLinks?.contains(target) && !menuToggle?.contains(target)) closeMenus();
    }
});

document.addEventListener("keydown", (event) => {
    if (event.key === "Escape") closeMenus();
});
