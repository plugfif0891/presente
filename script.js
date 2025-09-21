// Function to check if an element is in viewport
function isInViewport(element, offset = 0) {
    const rect = element.getBoundingClientRect();
    return (
        rect.top >= 0 &&
        rect.left >= 0 &&
        rect.bottom <= (window.innerHeight || document.documentElement.clientHeight) + offset &&
        rect.right <= (window.innerWidth || document.documentElement.clientWidth)
    );
}

// Function to handle scroll animations
function handleScrollAnimations() {
    const elements = document.querySelectorAll('[data-animation]');

    elements.forEach(element => {
        if (element.classList.contains('animated')) return; // Skip if already animated

        // Adjust offset for better timing
        const offset = window.innerHeight * 0.15; // Trigger when 15% of element is in view

        if (isInViewport(element, offset)) {
            const animationType = element.getAttribute('data-animation');
            const delay = parseFloat(element.getAttribute('data-delay')) || 0;

            setTimeout(() => {
                element.classList.add('animated');
            }, delay * 1000);
        }
    });
}

// Parallax effect for hero image
function handleParallax() {
    const heroImage = document.getElementById('heroImage');
    if (heroImage) {
        const scrollPosition = window.pageYOffset;
        // Adjust the multiplier for more/less intense parallax
        heroImage.style.transform = `translateY(${scrollPosition * 0.3}px) scale(1.05)`;
    }
}

// Initial check and event listeners
document.addEventListener('DOMContentLoaded', () => {
    // Initial fade-in for hero image (if not covered by general animation)
    const heroImage = document.getElementById('heroImage');
    if (heroImage) {
        heroImage.classList.add('animated');
    }

    // Run animations on load
    handleScrollAnimations();

    // Listen for scroll events
    window.addEventListener('scroll', () => {
        handleParallax();
        handleScrollAnimations();
    });

    // Run parallax on load to set initial position
    handleParallax();
});

// For demonstration purposes, Kwai icon is a regular image.
// If you want to use Font Awesome for Kwai, you'd need a custom icon or a different approach.
// As Font Awesome doesn't have a direct Kwai icon.

