
const navLinks = document.getElementById("navLinks");
const navItems = document.querySelectorAll(".nav-links a");
const menuBtn = document.querySelector(".menu-btn");
const header = document.querySelector("header");


/* ========================================
   MOBILE MENU
======================================== */

function toggleMenu() {
    const open = navLinks.classList.toggle("active");
    menuBtn.setAttribute("aria-expanded", open);
}


/* ========================================
   ACTIVE NAVIGATION ON CLICK
======================================== */

navItems.forEach(link => {
    link.addEventListener("click", function () {

        navItems.forEach(item => {
            item.classList.remove("active");
        });

        this.classList.add("active");

        navLinks.classList.remove("active");

        menuBtn.setAttribute("aria-expanded", false);

    });
});


/* ========================================
   ACTIVE NAVIGATION WHILE SCROLLING
======================================== */

const spy = new IntersectionObserver(entries => {

    entries.forEach(entry => {

        if (entry.isIntersecting) {

            navItems.forEach(a => {

                a.classList.toggle(
                    "active",
                    a.getAttribute("href") === "#" + entry.target.id
                );

            });

        }

    });

}, {
    rootMargin: "-40% 0px -55% 0px"
});

document.querySelectorAll("section[id]").forEach(s => {
    spy.observe(s);
});


/* ========================================
   SCROLL REVEAL ANIMATION
======================================== */

const targets = document.querySelectorAll(
    ".section .section-label, " +
    ".section h2, " +
    ".section > p, " +
    ".education, " +
    ".skill-card, " +
    ".project-card, " +
    ".contact-links"
);

targets.forEach(el => {

    el.classList.add("reveal");

    // Stagger card animations
    if (el.matches(".skill-card, .project-card")) {

        const index = [...el.parentElement.children].indexOf(el);

        el.style.setProperty(
            "--d",
            (index % 3) * 0.12 + "s"
        );

    }

});

const reveal = new IntersectionObserver((entries, obs) => {

    entries.forEach(entry => {

        if (entry.isIntersecting) {

            entry.target.classList.add("visible");

            obs.unobserve(entry.target);

        }

    });

}, {
    threshold: 0.15
});

targets.forEach(el => {
    reveal.observe(el);
});


/* ========================================
   SCROLL PROGRESS BAR AND HEADER
======================================== */

const progress = document.createElement("div");

progress.className = "progress";

document.body.prepend(progress);

function onScroll() {

    const max =
        document.documentElement.scrollHeight -
        window.innerHeight;

    progress.style.transform =
        "scaleX(" +
        (max > 0 ? window.scrollY / max : 0) +
        ")";

    header.classList.toggle(
        "scrolled",
        window.scrollY > 40
    );

}

window.addEventListener("scroll", onScroll, {
    passive: true
});

onScroll();


/* ========================================
   CURSOR GLOW EFFECT
======================================== */

if (window.matchMedia("(hover: hover)").matches) {

    let x = window.innerWidth / 2;
    let y = window.innerHeight / 3;

    let tx = x;
    let ty = y;

    document.addEventListener("mousemove", e => {

        tx = e.clientX;
        ty = e.clientY;

        document.body.classList.add("glow-on");

    });

    document.documentElement.addEventListener(
        "mouseleave",
        () => {

            document.body.classList.remove("glow-on");

        }
    );

    (function follow() {

        x += (tx - x) * 0.12;
        y += (ty - y) * 0.12;

        document.body.style.setProperty(
            "--mx",
            x + "px"
        );

        document.body.style.setProperty(
            "--my",
            y + "px"
        );

        requestAnimationFrame(follow);

    })();

}


/* ========================================
   PROJECT MODALS
   SKINSYNC AND KUKI CRUMBS
======================================== */

let previousFocus = null;


/* OPEN PROJECT MODAL */

function openModal(modalId) {

    const modal = document.getElementById(modalId);

    if (!modal || modal.open) {
        return;
    }

    previousFocus = document.activeElement;

    modal.showModal();

    document.body.classList.add("modal-open");

    modal.scrollTop = 0;

    const closeButton = modal.querySelector(".close-modal");

    if (closeButton) {
        closeButton.focus({ preventScroll: true });
    }

}


/* CLOSE PROJECT MODAL */

function closeModal(modalId) {

    const modal = document.getElementById(modalId);

    if (modal && modal.open) {

        modal.close();

    }

}


/* MODAL EVENT LISTENERS */

document.querySelectorAll("dialog.project-modal").forEach(modal => {

    // Restore scrolling when modal closes
    modal.addEventListener("close", function () {

        document.body.classList.remove("modal-open");

        document.body.style.overflow = "";

        if (previousFocus) {

            previousFocus.focus({
                preventScroll: true
            });

            previousFocus = null;

        }

    });


    // Close when clicking outside the modal
    modal.addEventListener("click", function (event) {

        if (event.target !== modal) {
            return;
        }

        const rect = modal.getBoundingClientRect();

        const outside =
            event.clientX < rect.left ||
            event.clientX > rect.right ||
            event.clientY < rect.top ||
            event.clientY > rect.bottom;

        if (outside) {

            closeModal(modal.id);

        }

    });


    // Close when pressing Escape
    modal.addEventListener("cancel", function (event) {

        event.preventDefault();

        closeModal(modal.id);

    });

});
