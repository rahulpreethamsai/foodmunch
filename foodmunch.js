document.addEventListener("DOMContentLoaded", () => {
    /**
     * Changes navbar background on scroll for better visibility.
     */
    const handleNavbarScroll = () => {
        const header = document.querySelector(".header");
        if (!header) return;

        window.addEventListener("scroll", () => {
            if (window.scrollY > 50) {
                header.classList.add("scrolled");
            } else {
                header.classList.remove("scrolled");
            }
        });
    };

    /**
     * Shows or hides the scroll-to-top button based on scroll position.
     */
    const handleScrollToTopButton = () => {
        const scrollToTopBtn = document.querySelector(".scroll-to-top");
        if (!scrollToTopBtn) return;

        window.addEventListener("scroll", () => {
            if (window.scrollY > 300) {
                scrollToTopBtn.classList.add("visible");
            } else {
                scrollToTopBtn.classList.remove("visible");
            }
        });
    };

    /**
     * Adds a fade-in animation to elements as they enter the viewport.
     * Uses the Intersection Observer API for performance.
     */
    const handleFadeInAnimation = () => {
        const fadeElements = document.querySelectorAll(".fade-in");
        if (fadeElements.length === 0) return;

        const observer = new IntersectionObserver((entries) => {
            entries.forEach(entry => {
                if (entry.isIntersecting) {
                    entry.target.classList.add("visible");
                    observer.unobserve(entry.target); // Animate only once
                }
            });
        }, {
            threshold: 0.1 // Trigger when 10% of the element is visible
        });

        fadeElements.forEach(el => observer.observe(el));
    };

    // Initialize all functionalities
    handleNavbarScroll();
    handleScrollToTopButton();
    handleFadeInAnimation();
});