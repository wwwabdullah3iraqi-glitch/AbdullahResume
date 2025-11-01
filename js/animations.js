// Animation functions

// Splash Text Animation
function animateSplashText() {
    const splashElements = document.querySelectorAll('.splash-text.initial-state');
    
    splashElements.forEach((element, index) => {
        // Remove initial state and add animated class with delay
        setTimeout(() => {
            element.classList.remove('initial-state');
            element.classList.add('animated');
        }, index * 300 + 500); // Staggered delay
    });
}

// Create popping stars animation
function createStars() {
    const starsBackground = document.getElementById('starsBackground');
    const starCount = 100;
    
    for (let i = 0; i < starCount; i++) {
        const star = document.createElement('div');
        star.className = 'star';
        
        // Random properties
        const size = Math.random() * 3 + 1;
        const posX = Math.random() * 100;
        const posY = Math.random() * 100;
        const duration = Math.random() * 5 + 3;
        const delay = Math.random() * 5;
        
        // Apply styles
        star.style.width = `${size}px`;
        star.style.height = `${size}px`;
        star.style.left = `${posX}%`;
        star.style.top = `${posY}%`;
        star.style.animationDuration = `${duration}s`;
        star.style.animationDelay = `${delay}s`;
        
        // Random color for some stars
        if (Math.random() > 0.7) {
            const colors = ['#3498db', '#e74c3c', '#f1c40f', '#9b59b6'];
            const randomColor = colors[Math.floor(Math.random() * colors.length)];
            star.style.background = randomColor;
            star.style.boxShadow = `0 0 ${size * 3}px ${randomColor}`;
        }
        
        starsBackground.appendChild(star);
    }
}

// Animate skill bars when they come into view
function animateSkillBars() {
    const skillBars = document.querySelectorAll('.skill-progress');
    skillBars.forEach(bar => {
        const rect = bar.getBoundingClientRect();
        if (rect.top < window.innerHeight - 100 && !bar.classList.contains('animated')) {
            const width = bar.getAttribute('data-width');
            bar.style.width = `${width}%`;
            bar.classList.add('animated');
        }
    });
}

// Check for skill bar animation on scroll
window.addEventListener('scroll', animateSkillBars);