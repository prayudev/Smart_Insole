
// MOBILE NAVIGATION
const menuBtn = document.getElementById("menuBtn");
const navMenu = document.getElementById("navMenu");

menuBtn.addEventListener("click", () => {
    const opened = navMenu.classList.toggle("open");
    menuBtn.setAttribute("aria-expanded", String(opened));
    menuBtn.textContent = opened ? "✕" : "☰";
});

// CLOSE MENU
document.querySelectorAll("#navMenu a").forEach(link => {
    link.addEventListener("click", () => {
        navMenu.classList.remove("open");
        menuBtn.textContent = "☰";
        menuBtn.setAttribute("aria-expanded", "false");
    });
});

// SCROLL ANIMATION
const revealElements = document.querySelectorAll(
    ".section-heading, .layer-card, .step-card, .feature-item, .application-card, .founder-box, .contact-form, .about-content"
);

revealElements.forEach(element => element.classList.add("reveal"));

if ("IntersectionObserver" in window) {
    const observer = new IntersectionObserver(entries => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                entry.target.classList.add("visible");
                observer.unobserve(entry.target);
            }
        });
    }, { threshold: 0.12 });

    revealElements.forEach(element => observer.observe(element));
} else {
    revealElements.forEach(element => element.classList.add("visible"));
}

// BACK TO TOP
const backTop = document.getElementById("backTop");

window.addEventListener("scroll", () => {
    backTop.classList.toggle("visible", window.scrollY > 400);
});

// FOOTER YEAR
document.getElementById("year").textContent =
    new Date().getFullYear();

// FORMSPREE CONTACT FORM
const contactForm = document.getElementById("contactForm");
const formStatus = document.getElementById("formStatus");
const submitBtn = document.getElementById("submitBtn");

contactForm.addEventListener("submit", async (event) => {
    event.preventDefault();

    if (!contactForm.reportValidity()) return;

    submitBtn.disabled = true;
    submitBtn.textContent = "Sending...";
    formStatus.textContent = "";

    try {
        const response = await fetch(contactForm.action, {
            method: "POST",
            body: new FormData(contactForm),
            headers: {
                "Accept": "application/json"
            }
        });

        if (response.ok) {
            formStatus.textContent =
                "✓ Thank you! Your message has been sent successfully.";

            contactForm.reset();
        } else {
            formStatus.textContent =
                "Something went wrong. Please try again.";
        }

    } catch (error) {
        formStatus.textContent =
            "Network error. Please check your internet connection.";
    }

    submitBtn.disabled = false;
    submitBtn.textContent = "Send Message ↗";
});
