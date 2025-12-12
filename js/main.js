


// UPPER_CASE constant used for configuration
const SCROLL_OFFSET_VALUE = 70;

// camelCase function for initializing event listeners
function initPortfolioEvents() {
    
    // 1. Handle Smooth Scrolling for Navbar Links
    // Only using $ or letters in variable names
    const $navLinks = document.querySelectorAll('a[href^="#"]');

    $navLinks.forEach(link => {
        link.addEventListener('click', function(e) {
            // Prevent default jump-to behavior
            e.preventDefault();

            // Get the target section ID (e.g., #portfolio)
            const targetId = this.getAttribute('href');
            const targetElement = document.querySelector(targetId);

            if (targetElement) {
                // Calculate position accounting for fixed header
                const elementPosition = targetElement.getBoundingClientRect().top;
                const offsetPosition = elementPosition + window.pageYOffset - SCROLL_OFFSET_VALUE;

                window.scrollTo({
                    top: offsetPosition,
                    behavior: 'smooth'
                });

                // Close mobile menu if open upon click
                $('.navbar-collapse').collapse('hide');
            }
        });
    });

    // 2. Handle Contact Form Submission Confirmation
    const contactForm = document.getElementById('contactForm');
    const feedbackMessage = document.getElementById('formFeedback');

    if (contactForm) {
        contactForm.addEventListener('submit', (e) => {
            // Stop actual form submission refresh
            e.preventDefault();
            
            // Show the hidden confirmation message
            feedbackMessage.style.display = 'block';
            
            // Clear the form inputs
            contactForm.reset();

            // Hide message after 4 seconds
            setTimeout(() => {
                 feedbackMessage.style.display = 'none';
            }, 4000);
        });
    }
}

// Initialize scripts when DOM is ready using ES6 arrow function
document.addEventListener('DOMContentLoaded', () => {
    initPortfolioEvents();
});
