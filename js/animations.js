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

// Enhanced Photography Collage Lightbox Functionality
document.addEventListener('DOMContentLoaded', function() {
    // Create lightbox modal
    const lightboxModal = document.createElement('div');
    lightboxModal.className = 'lightbox-modal';
    lightboxModal.innerHTML = `
        <span class="lightbox-close">&times;</span>
        <div class="lightbox-nav">
            <span class="lightbox-prev">&#10094;</span>
            <span class="lightbox-next">&#10095;</span>
        </div>
        <div class="lightbox-content">
            <img class="lightbox-img" src="" alt="">
            <div class="lightbox-caption"></div>
        </div>
    `;
    document.body.appendChild(lightboxModal);
    
    const collageItems = document.querySelectorAll('.collage-item');
    const lightboxImg = document.querySelector('.lightbox-img');
    const lightboxCaption = document.querySelector('.lightbox-caption');
    const closeBtn = document.querySelector('.lightbox-close');
    const prevBtn = document.querySelector('.lightbox-prev');
    const nextBtn = document.querySelector('.lightbox-next');
    
    let currentImageIndex = 0;
    const images = Array.from(collageItems).map(item => ({
        src: item.querySelector('img').src,
        alt: item.querySelector('img').alt,
        caption: item.querySelector('.collage-text').textContent
    }));
    
    // Open lightbox when clicking on collage item
    collageItems.forEach((item, index) => {
        item.addEventListener('click', () => {
            currentImageIndex = index;
            openLightbox();
        });
    });
    
    // Open lightbox function
    function openLightbox() {
        lightboxModal.style.display = 'block';
        updateLightbox();
        document.body.style.overflow = 'hidden';
        
        // Add entrance animation
        gsap.fromTo(lightboxModal, 
            { opacity: 0 },
            { opacity: 1, duration: 0.4, ease: "power2.out" }
        );
        
        gsap.fromTo('.lightbox-content',
            { scale: 0.9, opacity: 0 },
            { scale: 1, opacity: 1, duration: 0.5, ease: "back.out(1.7)" }
        );
    }
    
    // Close lightbox function
    function closeLightbox() {
        gsap.to(lightboxModal, {
            opacity: 0,
            duration: 0.3,
            ease: "power2.in",
            onComplete: () => {
                lightboxModal.style.display = 'none';
                document.body.style.overflow = 'auto';
            }
        });
    }
    
    // Update lightbox content
    function updateLightbox() {
        // Fade out current content
        gsap.to(lightboxImg, { opacity: 0, duration: 0.2, onComplete: () => {
            lightboxImg.src = images[currentImageIndex].src;
            lightboxImg.alt = images[currentImageIndex].alt;
            lightboxCaption.textContent = images[currentImageIndex].caption;
            
            // Fade in new content
            gsap.to(lightboxImg, { opacity: 1, duration: 0.3 });
        }});
    }
    
    // Navigate to previous image
    function prevImage() {
        currentImageIndex = (currentImageIndex - 1 + images.length) % images.length;
        updateLightbox();
    }
    
    // Navigate to next image
    function nextImage() {
        currentImageIndex = (currentImageIndex + 1) % images.length;
        updateLightbox();
    }
    
    // Event listeners
    closeBtn.addEventListener('click', closeLightbox);
    prevBtn.addEventListener('click', prevImage);
    nextBtn.addEventListener('click', nextImage);
    
    // Close lightbox when clicking outside the image
    lightboxModal.addEventListener('click', (e) => {
        if (e.target === lightboxModal) {
            closeLightbox();
        }
    });
    
    // Keyboard navigation
    document.addEventListener('keydown', (e) => {
        if (lightboxModal.style.display === 'block') {
            if (e.key === 'Escape') {
                closeLightbox();
            } else if (e.key === 'ArrowLeft') {
                prevImage();
            } else if (e.key === 'ArrowRight') {
                nextImage();
            }
        }
    });
    
    // Enhanced hover effects for desktop
    if (window.innerWidth > 768) {
        collageItems.forEach((item, index) => {
            item.addEventListener('mouseenter', () => {
                gsap.to(item, {
                    scale: 1.02,
                    duration: 0.3,
                    ease: "power2.out"
                });
            });
            
            item.addEventListener('mouseleave', () => {
                gsap.to(item, {
                    scale: 1,
                    duration: 0.3,
                    ease: "power2.out"
                });
            });
        });
    }
    
    // Add subtle parallax effect on scroll for desktop
    function addParallaxEffect() {
        if (window.innerWidth > 768) {
            const collageItems = document.querySelectorAll('.collage-item');
            const scrollPosition = window.pageYOffset;
            
            collageItems.forEach((item, index) => {
                const speed = 0.05 + (index * 0.02);
                const yPos = -(scrollPosition * speed);
                gsap.to(item, {
                    y: yPos,
                    duration: 0.1,
                    ease: "none"
                });
            });
        }
    }
    
    window.addEventListener('scroll', addParallaxEffect);
});