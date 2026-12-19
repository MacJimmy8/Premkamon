
document.addEventListener("DOMContentLoaded", function () {

    // Smooth scrolling for navigation links
    document.querySelectorAll('a[href^="#"]').forEach(function (link) {
        link.addEventListener("click", function (event) {
            const target = document.querySelector(this.getAttribute("href"));

            if (target) {
                event.preventDefault();
                target.scrollIntoView({
                    behavior: "smooth",
                    block: "start"
                });
            }
        });
    });


    // Scroll Reveal Animation
    const revealElements = document.querySelectorAll(".reveal");

    const observer = new IntersectionObserver(function (entries) {

        entries.forEach(function (entry) {

            if (entry.isIntersecting) {
                entry.target.classList.add("visible");

                // Stop observing after the animation has played
                observer.unobserve(entry.target);
            }

        });

    }, {
        threshold: 0.15
    });


    revealElements.forEach(function (element) {
        observer.observe(element);
    });

});
