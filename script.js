// Shivora Solutions - simple front-end interactions

document.addEventListener("DOMContentLoaded", () => {

    // Highlight the navigation item for the section currently on screen.
    const sections = document.querySelectorAll("section[id]");
    const navLinks = document.querySelectorAll(".nav-link");

    const observer = new IntersectionObserver((entries) => {
        entries.forEach((entry) => {
            if (!entry.isIntersecting) return;

            navLinks.forEach((link) => {
                link.classList.remove("active");
                if (link.getAttribute("href") === "#" + entry.target.id) {
                    link.classList.add("active");
                }
            });
        });
    }, { rootMargin: "-35% 0px -55% 0px" });

    sections.forEach((section) => observer.observe(section));


    // Close the mobile Bootstrap menu after a navigation click.
    const menu = document.getElementById("mainMenu");

    document.querySelectorAll(".nav-link, .nav-cta").forEach((link) => {
        link.addEventListener("click", () => {
            if (window.innerWidth < 992 && menu.classList.contains("show")) {
                bootstrap.Collapse.getOrCreateInstance(menu).hide();
            }
        });
    });


    // Demo contact form. Replace this later with a real email/form service.
    const form = document.getElementById("contactForm");
    const message = document.getElementById("formMessage");

    form.addEventListener("submit", (event) => {
        event.preventDefault();

        message.textContent =
            "Thanks! Your enquiry form is working. We can connect it to your business email next.";

        form.reset();
    });

});
