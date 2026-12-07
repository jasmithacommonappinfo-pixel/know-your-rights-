// Small site-wide enhancements. Navigation uses regular links so pages work offline.
document.addEventListener("DOMContentLoaded", () => {
    document.querySelectorAll("a[href^=\"#\"]").forEach((link) => {
        link.addEventListener("click", (event) => {
            const target = document.querySelector(link.getAttribute("href"));
            if (target) {
                event.preventDefault();
                target.scrollIntoView({ behavior: "smooth", block: "start" });
            }
        });
    });
});
