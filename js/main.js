// Main initialization file
document.addEventListener('DOMContentLoaded', function() {
    // Initialize all components
    createStars();
    animateSplashText();
    updateActiveNavLink();
    animateSkillBars();
    
    // Initialize AOS
    AOS.init({
        duration: 1000,
        once: true,
        offset: 100
    });
});

// Form submission
document.getElementById('contactForm').addEventListener('submit', function(e) {
    e.preventDefault();
    alert('Thank you for your message! I will get back to you soon.');
    this.reset();
});