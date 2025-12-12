/* File: js/main.js
   Description: ES6 compliant scripts for smooth scrolling and form handling.
*/

// UPPER_CASE constant for scroll offset calculation
const NAVBAR_HEIGHT_OFFSET = 70;

/* Function: initPortfolio functionality
   Uses camelCase convention.
   Sets up event listeners for the single-page application.
*/
const initPortfolioFunctionality = () => {
    
    // --- 1. Smooth Scrolling for Navbar ---
    // Select only links that start with # (anchor links)
    const $anchorLinks = document.querySelectorAll('a[href^="#"]');

    $anchorLinks.forEach(link => {
        link.addEventListener('click', function(e) {
            // Prevent default instant jump
            e.preventDefault();

            // Get target ID (e.g., #portfolio)
            const targetId = this.getAttribute('href');
            const targetElement = document.querySelector(targetId);

            if (targetElement) {
                // Calculate position relative to top of document
                const elementPosition = targetElement.getBoundingClientRect().top;
                // Subtract navbar height so the header isn't covered
                const offsetPosition = elementPosition + window.pageYOffset - NAVBAR_HEIGHT_OFFSET;

                // Perform the smooth scroll
                window.scrollTo({
                    top: offsetPosition,
                    behavior: 'smooth'
                });

                // Automatically close mobile menu after clicking a link (Bootstrap dependency)
                $('.navbar-collapse').collapse('hide');
            }
        });
    });

    // --- 2. Contact Form Handling stub ---
    const contactForm = document.getElementById('contactForm');
    const feedbackBox = document.getElementById('formFeedback');

    // Only run if form exists on page
    if (contactForm) {
        contactForm.addEventListener('submit', (e) => {
            // Prevent actual browser submission/refresh
            e.preventDefault();
            
            // Show success message
            feedbackBox.style.display = 'block';
            
            // Clear form inputs
            contactForm.reset();

            // Hide message after 5 seconds using arrow function
            setTimeout(() => {
                 feedbackBox.style.display = 'none';
            }, 5000);
        });
    }
}

// Initialize scripts when DOM is fully loaded
document.addEventListener('DOMContentLoaded', () => {
    initPortfolioFunctionality();
});

