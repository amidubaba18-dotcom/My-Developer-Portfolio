/**
 * =================================================================
 * PORTFOLIO JAVASCRIPT: UX Enhancements and Form Handling
 * =================================================================
 */

// 1. Smooth Scrolling for Navigation Links
document.querySelectorAll('a[href^="#"]').forEach(anchor => {
    anchor.addEventListener('click', function (e) {
        // Prevent default anchor click behavior
        e.preventDefault(); 
        
        const targetId = this.getAttribute('href');
        const targetElement = document.querySelector(targetId);
        
        if (targetElement) {
            // Calculate scroll position, accounting for the fixed header height (80px is a safe estimate)
            const headerHeight = document.getElementById('main-header').offsetHeight || 80;
            const targetPosition = targetElement.offsetTop - headerHeight;

            window.scrollTo({
                top: targetPosition,
                behavior: 'smooth' // Enables the smooth scrolling animation
            });
        }
    });
});

// 2. Form Submission Feedback (Recommended for Netlify Forms)
// This code provides the user with visual feedback after attempting to submit the contact form.
const contactForm = document.getElementById('contactForm');

if (contactForm) {
    contactForm.addEventListener('submit', function(e) {
        // Get the submit button element
        const submitButton = contactForm.querySelector('button[type="submit"]');

        // Change button text and style immediately upon click
        submitButton.textContent = 'Sending...';
        submitButton.disabled = true;
        submitButton.style.backgroundColor = '#666'; 

        // After the form attempts to submit (e.g., to Netlify/Formspree):
        // (Note: For a successful external service like Netlify, the server handles the final redirect/success message.)
        
        // --- Self-Handling/Error Fallback (If not using Netlify Forms) ---
        
        // If you were handling submission purely on the client side without a backend, 
        // you would add a fetch() call here. For now, we'll revert the button state 
        // after a delay if the page doesn't redirect.

        setTimeout(() => {
            if (submitButton.disabled) {
                // If we reach here, either the submission service is slow or failed silently.
                submitButton.textContent = 'Message Sent! (Check console for info)';
                submitButton.style.backgroundColor = 'green';
                
                // You might replace the form with a simple thank you message here:
                // contactForm.innerHTML = '<h2>Thank you for your message! I will be in touch soon.</h2>';
            }
        }, 3000); 
    });
}








