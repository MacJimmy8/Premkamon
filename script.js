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
                observer.unobserve(entry.target);
            }
        });
    }, {
        threshold: 0.15
    });

    revealElements.forEach(function (element) {
        observer.observe(element);
    });


    // University Works Filter
    const filterButtons = document.querySelectorAll(".filter-btn");
    const mediaCards = document.querySelectorAll(".media-card");

    filterButtons.forEach(function (button) {
        button.addEventListener("click", function () {
            const filter = this.dataset.filter;

            filterButtons.forEach(function (btn) {
                btn.classList.remove("active");
            });
            this.classList.add("active");

            mediaCards.forEach(function (card) {
                const match = filter === "all" || card.dataset.type === filter;
                card.classList.toggle("is-hidden", !match);
            });
        });
    });


    // Lightbox Modal for Images & Videos
    const lightbox = document.getElementById("mediaLightbox");
    const lightboxStage = document.getElementById("lightboxStage");
    const lightboxTitle = document.getElementById("lightboxTitle");
    const lightboxMeta = document.getElementById("lightboxMeta");
    const lightboxClose = document.getElementById("lightboxClose");

    function closeLightbox() {
        lightbox.classList.remove("open");
        lightbox.setAttribute("aria-hidden", "true");
        lightboxStage.innerHTML = "";
    }

    mediaCards.forEach(function (card) {
        card.addEventListener("click", function () {
            const type = card.dataset.type;
            const src = card.dataset.src;
            const poster = card.dataset.poster || "";

            lightboxTitle.textContent = card.dataset.title || "";
            lightboxMeta.textContent = card.dataset.meta || "";
            lightboxStage.innerHTML = "";

            if (type === "image") {
                const img = document.createElement("img");
                img.src = src;
                img.alt = card.dataset.title || "";
                lightboxStage.appendChild(img);
            } else {
                const video = document.createElement("video");
                video.src = src;
                video.controls = true;
                video.autoplay = true;
                video.playsInline = true;
                if (poster) video.poster = poster;
                lightboxStage.appendChild(video);
            }

            lightbox.classList.add("open");
            lightbox.setAttribute("aria-hidden", "false");
        });
    });

    lightboxClose.addEventListener("click", closeLightbox);
    lightbox.addEventListener("click", function (event) {
        if (event.target === lightbox) closeLightbox();
    });
    document.addEventListener("keydown", function (event) {
        if (event.key === "Escape" && lightbox.classList.contains("open")) {
            closeLightbox();
        }
    });

});
