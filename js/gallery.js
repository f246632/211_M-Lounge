/**
 * M Lounge - Gallery & Lightbox JavaScript
 * Handles image gallery and lightbox functionality
 */

// DOM Elements
const galleryItems = document.querySelectorAll('.gallery-item');
const lightbox = document.getElementById('lightbox');
const lightboxImage = document.getElementById('lightboxImage');
const lightboxClose = document.getElementById('lightboxClose');
const lightboxPrev = document.getElementById('lightboxPrev');
const lightboxNext = document.getElementById('lightboxNext');

// Gallery state
let currentImageIndex = 0;
const images = [];

// ===================================
// Initialize Gallery
// ===================================

function initGallery() {
    // Collect all gallery images
    galleryItems.forEach((item, index) => {
        const img = item.querySelector('img');
        if (img) {
            images.push({
                src: img.src,
                alt: img.alt || `Gallery Image ${index + 1}`
            });
        }

        // Add click event to open lightbox
        item.addEventListener('click', () => {
            openLightbox(index);
        });

        // Add keyboard accessibility
        item.setAttribute('tabindex', '0');
        item.setAttribute('role', 'button');
        item.setAttribute('aria-label', `View image: ${img.alt || `Gallery Image ${index + 1}`}`);

        item.addEventListener('keydown', (e) => {
            if (e.key === 'Enter' || e.key === ' ') {
                e.preventDefault();
                openLightbox(index);
            }
        });
    });
}

// ===================================
// Lightbox Functions
// ===================================

function openLightbox(index) {
    currentImageIndex = index;
    updateLightboxImage();
    lightbox.classList.add('active');
    document.body.style.overflow = 'hidden'; // Prevent background scrolling

    // Focus management for accessibility
    lightbox.focus();
}

function closeLightbox() {
    lightbox.classList.remove('active');
    document.body.style.overflow = ''; // Restore scrolling
}

function updateLightboxImage() {
    if (images[currentImageIndex]) {
        lightboxImage.src = images[currentImageIndex].src;
        lightboxImage.alt = images[currentImageIndex].alt;

        // Preload adjacent images for smoother transitions
        preloadAdjacentImages();
    }
}

function showPreviousImage() {
    currentImageIndex = (currentImageIndex - 1 + images.length) % images.length;
    updateLightboxImage();
    animateImageTransition('prev');
}

function showNextImage() {
    currentImageIndex = (currentImageIndex + 1) % images.length;
    updateLightboxImage();
    animateImageTransition('next');
}

function animateImageTransition(direction) {
    lightboxImage.style.opacity = '0';
    lightboxImage.style.transform = direction === 'next' ? 'translateX(20px)' : 'translateX(-20px)';

    setTimeout(() => {
        lightboxImage.style.transition = 'opacity 0.3s ease, transform 0.3s ease';
        lightboxImage.style.opacity = '1';
        lightboxImage.style.transform = 'translateX(0)';
    }, 50);
}

function preloadAdjacentImages() {
    // Preload previous and next images
    const prevIndex = (currentImageIndex - 1 + images.length) % images.length;
    const nextIndex = (currentImageIndex + 1) % images.length;

    [prevIndex, nextIndex].forEach(index => {
        if (images[index]) {
            const img = new Image();
            img.src = images[index].src;
        }
    });
}

// ===================================
// Event Listeners
// ===================================

// Close lightbox
if (lightboxClose) {
    lightboxClose.addEventListener('click', closeLightbox);
}

// Navigate to previous image
if (lightboxPrev) {
    lightboxPrev.addEventListener('click', (e) => {
        e.stopPropagation();
        showPreviousImage();
    });
}

// Navigate to next image
if (lightboxNext) {
    lightboxNext.addEventListener('click', (e) => {
        e.stopPropagation();
        showNextImage();
    });
}

// Close lightbox when clicking on background
if (lightbox) {
    lightbox.addEventListener('click', (e) => {
        if (e.target === lightbox) {
            closeLightbox();
        }
    });
}

// Keyboard navigation
document.addEventListener('keydown', (e) => {
    if (!lightbox.classList.contains('active')) return;

    switch(e.key) {
        case 'Escape':
            closeLightbox();
            break;
        case 'ArrowLeft':
            showPreviousImage();
            break;
        case 'ArrowRight':
            showNextImage();
            break;
    }
});

// Touch/Swipe support for mobile
let touchStartX = 0;
let touchEndX = 0;

if (lightbox) {
    lightbox.addEventListener('touchstart', (e) => {
        touchStartX = e.changedTouches[0].screenX;
    }, { passive: true });

    lightbox.addEventListener('touchend', (e) => {
        touchEndX = e.changedTouches[0].screenX;
        handleSwipe();
    }, { passive: true });
}

function handleSwipe() {
    const swipeThreshold = 50;
    const diff = touchStartX - touchEndX;

    if (Math.abs(diff) > swipeThreshold) {
        if (diff > 0) {
            // Swipe left - show next image
            showNextImage();
        } else {
            // Swipe right - show previous image
            showPreviousImage();
        }
    }
}

// ===================================
// Gallery Grid Animation on Scroll
// ===================================

function animateGalleryOnScroll() {
    const galleryObserver = new IntersectionObserver((entries) => {
        entries.forEach((entry, index) => {
            if (entry.isIntersecting) {
                setTimeout(() => {
                    entry.target.style.opacity = '1';
                    entry.target.style.transform = 'translateY(0)';
                }, index * 100); // Stagger animation
                galleryObserver.unobserve(entry.target);
            }
        });
    }, {
        threshold: 0.1,
        rootMargin: '0px 0px -50px 0px'
    });

    galleryItems.forEach(item => {
        item.style.opacity = '0';
        item.style.transform = 'translateY(30px)';
        item.style.transition = 'opacity 0.5s ease, transform 0.5s ease';
        galleryObserver.observe(item);
    });
}

// ===================================
// Lazy Loading for Gallery Images
// ===================================

function setupLazyLoading() {
    const lazyImages = document.querySelectorAll('.gallery-item img');

    const imageObserver = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                const img = entry.target;

                // Add loading animation
                img.style.opacity = '0';

                // Simulate image load
                img.onload = () => {
                    img.style.transition = 'opacity 0.5s ease';
                    img.style.opacity = '1';
                };

                imageObserver.unobserve(img);
            }
        });
    }, {
        rootMargin: '50px'
    });

    lazyImages.forEach(img => {
        imageObserver.observe(img);
    });
}

// ===================================
// Responsive Gallery Grid
// ===================================

function adjustGalleryLayout() {
    const gallery = document.querySelector('.gallery-grid');
    if (!gallery) return;

    const windowWidth = window.innerWidth;

    // Adjust grid based on screen size
    if (windowWidth < 480) {
        gallery.style.gridTemplateColumns = '1fr';
    } else if (windowWidth < 768) {
        gallery.style.gridTemplateColumns = 'repeat(2, 1fr)';
    } else {
        gallery.style.gridTemplateColumns = 'repeat(auto-fit, minmax(300px, 1fr))';
    }
}

// ===================================
// Image Error Handling
// ===================================

function setupImageErrorHandling() {
    const allImages = document.querySelectorAll('.gallery-item img, #lightboxImage');

    allImages.forEach(img => {
        img.addEventListener('error', () => {
            console.warn(`Failed to load image: ${img.src}`);
            img.alt = 'Bild konnte nicht geladen werden';
            img.style.background = '#f0f0f0';
        });
    });
}

// ===================================
// Initialize on DOM Load
// ===================================

document.addEventListener('DOMContentLoaded', () => {
    initGallery();
    animateGalleryOnScroll();
    setupLazyLoading();
    adjustGalleryLayout();
    setupImageErrorHandling();

    // Re-adjust layout on window resize
    let resizeTimer;
    window.addEventListener('resize', () => {
        clearTimeout(resizeTimer);
        resizeTimer = setTimeout(adjustGalleryLayout, 250);
    });
});

// ===================================
// Export functions for external use
// ===================================

window.galleryFunctions = {
    openLightbox,
    closeLightbox,
    showNextImage,
    showPreviousImage
};

// ===================================
// Performance Monitoring (Development)
// ===================================

if (console && typeof console.log === 'function') {
    console.log('%c📸 Gallery Module Loaded', 'color: #8B4513; font-weight: bold;');
    console.log(`Total gallery images: ${images.length || galleryItems.length}`);
}
