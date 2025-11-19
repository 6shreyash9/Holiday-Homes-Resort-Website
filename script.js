// ===========================
// INITIALIZATION
// ===========================

document.addEventListener('DOMContentLoaded', function() {
    initializeWebsite();
});

function initializeWebsite() {
    initCustomCursor();
    initProgressBar();
    initFloatingObjects();
    initNavigation();
    initHeroSlider();
    initScrollAnimations();
    initFilters();
    initModals();
    initForms();
    initScrollToTop();
    initStatsCounter();
    initMagneticEffects();
    initParallax();
    initGalleryLightbox();
}

// ===========================
// CUSTOM CURSOR
// ===========================

function initCustomCursor() {
    const cursor = document.querySelector('.custom-cursor');
    const cursorFollower = document.querySelector('.cursor-follower');
    
    if (!cursor || !cursorFollower) return;
    
    let mouseX = 0, mouseY = 0;
    let followerX = 0, followerY = 0;
    
    document.addEventListener('mousemove', (e) => {
        mouseX = e.clientX;
        mouseY = e.clientY;
        
        cursor.style.left = mouseX + 'px';
        cursor.style.top = mouseY + 'px';
    });
    
    // Smooth follower animation
    function animateFollower() {
        followerX += (mouseX - followerX) * 0.1;
        followerY += (mouseY - followerY) * 0.1;
        
        cursorFollower.style.left = followerX + 'px';
        cursorFollower.style.top = followerY + 'px';
        
        requestAnimationFrame(animateFollower);
    }
    animateFollower();
    
    // Cursor interactions
    const interactiveElements = document.querySelectorAll('a, button, .room-card, .facility-card, .gallery-item, .movie-card, .dining-card, .marriage-card');
    
    interactiveElements.forEach(el => {
        el.addEventListener('mouseenter', () => {
            cursor.style.transform = 'translate(-50%, -50%) scale(1.5)';
            cursorFollower.style.transform = 'translate(-50%, -50%) scale(1.5)';
        });
        
        el.addEventListener('mouseleave', () => {
            cursor.style.transform = 'translate(-50%, -50%) scale(1)';
            cursorFollower.style.transform = 'translate(-50%, -50%) scale(1)';
        });
    });
}

// ===========================
// PROGRESS BAR
// ===========================

function initProgressBar() {
    const progressBar = document.getElementById('progressBar');
    
    window.addEventListener('scroll', () => {
        const windowHeight = document.documentElement.scrollHeight - document.documentElement.clientHeight;
        const scrolled = (window.scrollY / windowHeight) * 100;
        progressBar.style.width = scrolled + '%';
    });
}

// ===========================
// FLOATING BACKGROUND OBJECTS
// ===========================

function initFloatingObjects() {
    const floatObjects = document.querySelectorAll('.float-object');
    
    floatObjects.forEach((obj, index) => {
        // Random starting positions
        obj.style.left = Math.random() * 100 + '%';
        obj.style.top = Math.random() * 100 + '%';
        
        // Random animation duration
        const duration = 20 + Math.random() * 30;
        obj.style.animationDuration = `${duration}s`;
        obj.style.animationDelay = `${index * 1.5}s`;
    });
    
    // Mouse parallax effect for floating objects
    let mouseX = 0, mouseY = 0;
    
    document.addEventListener('mousemove', (e) => {
        mouseX = (e.clientX / window.innerWidth - 0.5) * 2;
        mouseY = (e.clientY / window.innerHeight - 0.5) * 2;
    });
    
    function animateFloatingBg() {
        const floatingBg = document.querySelector('.floating-bg');
        if (floatingBg) {
            floatingBg.style.transform = `translate(${mouseX * 30}px, ${mouseY * 30}px)`;
        }
        requestAnimationFrame(animateFloatingBg);
    }
    animateFloatingBg();
}

// ===========================
// NAVIGATION
// ===========================

function initNavigation() {
    const navbar = document.getElementById('navbar');
    const navLinks = document.querySelectorAll('.nav-link');
    const hamburger = document.getElementById('hamburger');
    const navMenu = document.getElementById('navMenu');
    
    // Scroll effect
    window.addEventListener('scroll', () => {
        if (window.scrollY > 100) {
            navbar.classList.add('scrolled');
        } else {
            navbar.classList.remove('scrolled');
        }
        updateActiveLink();
    });
    
    // Update active navigation link
    function updateActiveLink() {
        const sections = document.querySelectorAll('section');
        let current = '';
        
        sections.forEach(section => {
            const sectionTop = section.offsetTop;
            const sectionHeight = section.clientHeight;
            if (scrollY >= (sectionTop - 200)) {
                current = section.getAttribute('id');
            }
        });
        
        navLinks.forEach(link => {
            link.classList.remove('active');
            if (link.getAttribute('href') === `#${current}`) {
                link.classList.add('active');
            }
        });
    }
    
    // Mobile menu toggle
    hamburger.addEventListener('click', () => {
        navMenu.classList.toggle('active');
        hamburger.classList.toggle('active');
    });
    
    // Close mobile menu on link click
    navLinks.forEach(link => {
        link.addEventListener('click', () => {
            navMenu.classList.remove('active');
            hamburger.classList.remove('active');
        });
    });
    
    // Smooth scroll
    document.querySelectorAll('a[href^="#"]').forEach(anchor => {
        anchor.addEventListener('click', function (e) {
            e.preventDefault();
            const target = document.querySelector(this.getAttribute('href'));
            if (target) {
                target.scrollIntoView({
                    behavior: 'smooth',
                    block: 'start'
                });
            }
        });
    });
}

// ===========================
// HERO SLIDER
// ===========================

function initHeroSlider() {
    const slides = document.querySelectorAll('.hero-slide');
    const prevBtn = document.querySelector('.slider-btn.prev');
    const nextBtn = document.querySelector('.slider-btn.next');
    const dotsContainer = document.querySelector('.slider-dots');
    
    let currentSlide = 0;
    const slideCount = slides.length;
    
    // Create dots
    for (let i = 0; i < slideCount; i++) {
        const dot = document.createElement('div');
        dot.classList.add('dot');
        if (i === 0) dot.classList.add('active');
        dot.addEventListener('click', () => goToSlide(i));
        dotsContainer.appendChild(dot);
    }
    
    const dots = document.querySelectorAll('.dot');
    
    function goToSlide(n) {
        slides[currentSlide].classList.remove('active');
        dots[currentSlide].classList.remove('active');
        
        currentSlide = (n + slideCount) % slideCount;
        
        slides[currentSlide].classList.add('active');
        dots[currentSlide].classList.add('active');
    }
    
    function nextSlide() {
        goToSlide(currentSlide + 1);
    }
    
    function prevSlide() {
        goToSlide(currentSlide - 1);
    }
    
    prevBtn.addEventListener('click', prevSlide);
    nextBtn.addEventListener('click', nextSlide);
    
    // Auto-advance slides
    setInterval(nextSlide, 5000);
    
    // Ripple effect on CTA buttons
    document.querySelectorAll('.hero-cta').forEach(button => {
        button.addEventListener('click', function(e) {
            const ripple = document.createElement('span');
            ripple.classList.add('ripple');
            
            const rect = this.getBoundingClientRect();
            const size = Math.max(rect.width, rect.height);
            const x = e.clientX - rect.left - size / 2;
            const y = e.clientY - rect.top - size / 2;
            
            ripple.style.width = ripple.style.height = size + 'px';
            ripple.style.left = x + 'px';
            ripple.style.top = y + 'px';
            
            this.appendChild(ripple);
            
            setTimeout(() => ripple.remove(), 600);
        });
    });
}

// ===========================
// SCROLL ANIMATIONS
// ===========================

function initScrollAnimations() {
    const observerOptions = {
        threshold: 0.1,
        rootMargin: '0px 0px -100px 0px'
    };
    
    // Reveal text animation
    const revealObserver = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                entry.target.classList.add('revealed');
                revealObserver.unobserve(entry.target);
            }
        });
    }, observerOptions);
    
    document.querySelectorAll('.reveal-text').forEach(el => {
        revealObserver.observe(el);
    });
    
    // Fade-in animation for cards
    const fadeObserver = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                entry.target.style.animation = 'fadeInUp 0.8s ease forwards';
                entry.target.style.opacity = '1';
                fadeObserver.unobserve(entry.target);
            }
        });
    }, observerOptions);
    
    document.querySelectorAll('.room-card, .marriage-card, .movie-card, .dining-card, .feature-box').forEach(el => {
        el.style.opacity = '0';
        fadeObserver.observe(el);
    });
}

// ===========================
// FILTERS
// ===========================

function initFilters() {
    // Rooms filter
    const roomsFilterBtns = document.querySelectorAll('.rooms-filter .filter-btn');
    const roomCards = document.querySelectorAll('.room-card');
    
    roomsFilterBtns.forEach(btn => {
        btn.addEventListener('click', () => {
            const filter = btn.getAttribute('data-filter');
            
            roomsFilterBtns.forEach(b => b.classList.remove('active'));
            btn.classList.add('active');
            
            roomCards.forEach(card => {
                if (filter === 'all' || card.getAttribute('data-category') === filter) {
                    card.style.display = 'block';
                    setTimeout(() => {
                        card.style.animation = 'fadeInUp 0.6s ease';
                    }, 10);
                } else {
                    card.style.display = 'none';
                }
            });
        });
    });
    
    // Movies filter
    const moviesFilterBtns = document.querySelectorAll('.movies-filter .filter-btn');
    const movieCards = document.querySelectorAll('.movie-card');
    
    moviesFilterBtns.forEach(btn => {
        btn.addEventListener('click', () => {
            const filter = btn.getAttribute('data-movie-filter');
            
            moviesFilterBtns.forEach(b => b.classList.remove('active'));
            btn.classList.add('active');
            
            movieCards.forEach(card => {
                if (card.getAttribute('data-movie-category') === filter) {
                    card.style.display = 'block';
                    setTimeout(() => {
                        card.style.animation = 'fadeInUp 0.6s ease';
                    }, 10);
                } else {
                    card.style.display = 'none';
                }
            });
        });
    });
    
    // Gallery filter
    const galleryFilterBtns = document.querySelectorAll('.gallery-filter .filter-btn');
    const galleryItems = document.querySelectorAll('.gallery-item');
    
    galleryFilterBtns.forEach(btn => {
        btn.addEventListener('click', () => {
            const filter = btn.getAttribute('data-gallery-filter');
            
            galleryFilterBtns.forEach(b => b.classList.remove('active'));
            btn.classList.add('active');
            
            galleryItems.forEach(item => {
                if (filter === 'all' || item.getAttribute('data-gallery-category') === filter) {
                    item.style.display = 'block';
                    setTimeout(() => {
                        item.style.animation = 'fadeInUp 0.6s ease';
                    }, 10);
                } else {
                    item.style.display = 'none';
                }
            });
        });
    });
}

// ===========================
// MODALS
// ===========================

function initModals() {
    const modal = document.getElementById('bookingModal');
    const closeModal = document.querySelector('.close-modal');
    const mainBookBtn = document.getElementById('mainBookBtn');
    
    // Open modal on main book button
    if (mainBookBtn) {
        mainBookBtn.addEventListener('click', () => {
            openBooking('general', 'General Booking');
        });
    }
    
    // Close modal
    closeModal.addEventListener('click', () => {
        modal.style.display = 'none';
        document.body.style.overflow = 'auto';
    });
    
    window.addEventListener('click', (e) => {
        if (e.target === modal) {
            modal.style.display = 'none';
            document.body.style.overflow = 'auto';
        }
    });
}

// Global booking function
window.openBooking = function(type, itemName) {
    const modal = document.getElementById('bookingModal');
    const modalTitle = document.getElementById('modalTitle');
    const bookingType = document.getElementById('bookingType');
    const bookingItem = document.getElementById('bookingItem');
    const bookingSummary = document.getElementById('bookingSummary');
    const checkoutField = document.getElementById('checkoutField');
    const showtimeField = document.getElementById('showtimeField');
    
    bookingType.value = type;
    bookingItem.value = itemName;
    
    // Update modal title
    const titles = {
        'room': 'Book Your Room',
        'hall': 'Book Event Hall',
        'movie': 'Book Movie Tickets',
        'dining': 'Reserve Your Table',
        'general': 'Complete Your Booking'
    };
    modalTitle.textContent = titles[type] || 'Complete Your Booking';
    
    // Show/hide fields based on booking type
    if (type === 'movie') {
        checkoutField.style.display = 'none';
        showtimeField.style.display = 'block';
        populateShowtimes(itemName);
    } else {
        checkoutField.style.display = 'block';
        showtimeField.style.display = 'none';
    }
    
    // Update booking summary
    bookingSummary.innerHTML = `
        <h3 style="color: var(--primary-gold); margin-bottom: 1rem;">Booking Summary</h3>
        <p style="color: rgba(245, 245, 245, 0.8);"><strong>Service:</strong> ${type.charAt(0).toUpperCase() + type.slice(1)}</p>
        <p style="color: rgba(245, 245, 245, 0.8);"><strong>Selected:</strong> ${itemName}</p>
    `;
    
    modal.style.display = 'block';
    document.body.style.overflow = 'hidden';
}

function populateShowtimes(movieName) {
    const showtimeSelect = document.getElementById('showtimeSelect');
    const showtimes = ['2:00 PM', '5:30 PM', '9:00 PM'];
    
    showtimeSelect.innerHTML = '<option value="">Select showtime</option>';
    showtimes.forEach(time => {
        const option = document.createElement('option');
        option.value = time;
        option.textContent = time;
        showtimeSelect.appendChild(option);
    });
}

// Room/Hall details functions
window.openRoomDetails = function(roomType) {
    alert(`Opening details for ${roomType}. Full details page would be implemented here.`);
}

window.openHallDetails = function(hallType) {
    alert(`Opening details for ${hallType} hall. Full details page would be implemented here.`);
}

// ===========================
// FORMS
// ===========================

function initForms() {
    // Booking form
    const bookingForm = document.getElementById('bookingForm');
    bookingForm.addEventListener('submit', (e) => {
        e.preventDefault();
        
        const bookingType = document.getElementById('bookingType').value;
        const bookingItem = document.getElementById('bookingItem').value;
        
        // Show success message
        alert(`🎉 Booking Confirmed!\n\nThank you for booking ${bookingItem}.\n\nYou will receive a confirmation email shortly with all the details.\n\nBooking ID: BK${Date.now()}`);
        
        // Close modal and reset form
        document.getElementById('bookingModal').style.display = 'none';
        document.body.style.overflow = 'auto';
        bookingForm.reset();
    });
    
    // Contact form
    const contactForm = document.getElementById('contactForm');
    if (contactForm) {
        contactForm.addEventListener('submit', (e) => {
            e.preventDefault();
            alert('✅ Message sent successfully! We will get back to you within 24 hours.');
            contactForm.reset();
        });
    }
    
    // Newsletter form
    const newsletterForm = document.querySelector('.newsletter-form');
    if (newsletterForm) {
        newsletterForm.addEventListener('submit', (e) => {
            e.preventDefault();
            alert('📧 Thank you for subscribing! Check your email for exclusive offers.');
            newsletterForm.reset();
        });
    }
}

// ===========================
// SCROLL TO TOP
// ===========================

function initScrollToTop() {
    const scrollTopBtn = document.getElementById('scrollTop');
    
    window.addEventListener('scroll', () => {
        if (window.scrollY > 500) {
            scrollTopBtn.classList.add('active');
        } else {
            scrollTopBtn.classList.remove('active');
        }
    });
    
    scrollTopBtn.addEventListener('click', () => {
        window.scrollTo({
            top: 0,
            behavior: 'smooth'
        });
    });
}

// ===========================
// STATS COUNTER
// ===========================

function initStatsCounter() {
    function animateCounter(element, target, duration, suffix = '+') {
        let current = 0;
        const increment = target / (duration / 16);
        
        const timer = setInterval(() => {
            current += increment;
            if (current >= target) {
                element.textContent = target.toLocaleString() + suffix;
                clearInterval(timer);
            } else {
                element.textContent = Math.floor(current).toLocaleString() + suffix;
            }
        }, 16);
    }
    
    const statsObserver = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                const statNumbers = entry.target.querySelectorAll('.stat-number');
                statNumbers.forEach(stat => {
                    const target = parseInt(stat.getAttribute('data-target'));
                    animateCounter(stat, target, 2000);
                });
                statsObserver.unobserve(entry.target);
            }
        });
    }, { threshold: 0.5 });
    
    const aboutSection = document.querySelector('.about-section');
    if (aboutSection) {
        statsObserver.observe(aboutSection);
    }
}

// ===========================
// 3D TILT EFFECT
// ===========================

document.querySelectorAll('[data-tilt]').forEach(card => {
    card.addEventListener('mousemove', (e) => {
        const rect = card.getBoundingClientRect();
        const x = e.clientX - rect.left;
        const y = e.clientY - rect.top;
        
        const centerX = rect.width / 2;
        const centerY = rect.height / 2;
        
        const rotateX = (y - centerY) / 15;
        const rotateY = (centerX - x) / 15;
        
        card.style.transform = `perspective(1000px) rotateX(${rotateX}deg) rotateY(${rotateY}deg) translateY(-15px)`;
    });
    
    card.addEventListener('mouseleave', () => {
        card.style.transform = 'perspective(1000px) rotateX(0) rotateY(0) translateY(0)';
    });
});

// ===========================
// MAGNETIC EFFECT
// ===========================

function initMagneticEffects() {
    document.querySelectorAll('.magnetic-card').forEach(card => {
        card.addEventListener('mousemove', (e) => {
            const rect = card.getBoundingClientRect();
            const x = e.clientX - rect.left - rect.width / 2;
            const y = e.clientY - rect.top - rect.height / 2;
            
            card.style.transform = `translate(${x * 0.15}px, ${y * 0.15}px)`;
        });
        
        card.addEventListener('mouseleave', () => {
            card.style.transform = 'translate(0, 0)';
        });
    });
}

// ===========================
// PARALLAX EFFECT
// ===========================

function initParallax() {
    window.addEventListener('scroll', () => {
        const scrolled = window.scrollY;
        const hero = document.querySelector('.hero');
        
        if (hero) {
            hero.style.transform = `translateY(${scrolled * 0.5}px)`;
        }
    });
}

// ===========================
// GALLERY LIGHTBOX
// ===========================

function initGalleryLightbox() {
    document.querySelectorAll('.gallery-item').forEach(item => {
        item.addEventListener('click', () => {
            const lightbox = document.createElement('div');
            lightbox.className = 'lightbox';
            lightbox.innerHTML = `
                <div class="lightbox-content">
                    <span class="close-lightbox">&times;</span>
                    <div style="background: ${item.style.background}; height: 85vh; width: 85vw; border-radius: 15px; box-shadow: 0 30px 100px rgba(212, 175, 55, 0.5);"></div>
                </div>
            `;
            
            lightbox.style.cssText = `
                position: fixed;
                top: 0;
                left: 0;
                width: 100%;
                height: 100%;
                background: rgba(0, 0, 0, 0.95);
                backdrop-filter: blur(10px);
                display: flex;
                align-items: center;
                justify-content: center;
                z-index: 3000;
                animation: fadeInUp 0.3s ease;
                cursor: zoom-out;
            `;
            
            document.body.appendChild(lightbox);
            document.body.style.overflow = 'hidden';
            
            const closeLightbox = lightbox.querySelector('.close-lightbox');
            closeLightbox.style.cssText = `
                position: absolute;
                top: 20px;
                right: 40px;
                font-size: 3rem;
                color: var(--primary-gold);
                cursor: pointer;
                z-index: 3001;
                width: 50px;
                height: 50px;
                display: flex;
                align-items: center;
                justify-content: center;
                background: rgba(26, 26, 26, 0.8);
                border-radius: 50%;
                transition: all 0.3s ease;
            `;
            
            function removeLightbox() {
                document.body.removeChild(lightbox);
                document.body.style.overflow = 'auto';
            }
            
            closeLightbox.addEventListener('click', removeLightbox);
            lightbox.addEventListener('click', (e) => {
                if (e.target === lightbox) {
                    removeLightbox();
                }
            });
            
            // Keyboard navigation
            document.addEventListener('keydown', function escapeHandler(e) {
                if (e.key === 'Escape') {
                    removeLightbox();
                    document.removeEventListener('keydown', escapeHandler);
                }
            });
        });
    });
}

// ===========================
// PAGE LOAD ANIMATION
// ===========================

window.addEventListener('load', () => {
    document.body.style.opacity = '0';
    setTimeout(() => {
        document.body.style.transition = 'opacity 1s ease';
        document.body.style.opacity = '1';
    }, 100);
    
    // Animate sections on load
    document.querySelectorAll('section').forEach((section, index) => {
        section.style.opacity = '0';
        section.style.transform = 'translateY(30px)';
        
        setTimeout(() => {
            section.style.transition = 'all 0.8s ease';
            section.style.opacity = '1';
            section.style.transform = 'translateY(0)';
        }, index * 150);
    });
});

// ===========================
// PERFORMANCE OPTIMIZATION
// ===========================

// Debounce function for scroll events
function debounce(func, wait) {
    let timeout;
    return function executedFunction(...args) {
        const later = () => {
            clearTimeout(timeout);
            func(...args);
        };
        clearTimeout(timeout);
        timeout = setTimeout(later, wait);
    };
}

// Throttle function for frequent events
function throttle(func, limit) {
    let inThrottle;
    return function() {
        const args = arguments;
        const context = this;
        if (!inThrottle) {
            func.apply(context, args);
            inThrottle = true;
            setTimeout(() => inThrottle = false, limit);
        }
    };
}

// ===========================
// UTILITY FUNCTIONS
// ===========================

// Format currency
function formatCurrency(amount) {
    return new Intl.NumberFormat('en-IN', {
        style: 'currency',
        currency: 'INR',
        minimumFractionDigits: 0
    }).format(amount);
}

// Format date
function formatDate(date) {
    return new Intl.DateTimeFormat('en-IN', {
        year: 'numeric',
        month: 'long',
        day: 'numeric'
    }).format(new Date(date));
}

// Show notification
function showNotification(message, type = 'success') {
    const notification = document.createElement('div');
    notification.style.cssText = `
        position: fixed;
        top: 100px;
        right: 20px;
        background: ${type === 'success' ? 'var(--primary-gold)' : '#ff4444'};
        color: var(--dark-bg);
        padding: 1.5rem 2rem;
        border-radius: 10px;
        box-shadow: 0 10px 40px rgba(0, 0, 0, 0.3);
        z-index: 10000;
        animation: slideInRight 0.4s ease;
        font-weight: 600;
    `;
    notification.textContent = message;
    
    document.body.appendChild(notification);
    
    setTimeout(() => {
        notification.style.animation = 'slideOutRight 0.4s ease';
        setTimeout(() => notification.remove(), 400);
    }, 3000);
}

// Add CSS for notification animations
const notificationStyles = document.createElement('style');
notificationStyles.textContent = `
    @keyframes slideInRight {
        from { transform: translateX(400px); opacity: 0; }
        to { transform: translateX(0); opacity: 1; }
    }
    @keyframes slideOutRight {
        from { transform: translateX(0); opacity: 1; }
        to { transform: translateX(400px); opacity: 0; }
    }
`;
document.head.appendChild(notificationStyles);

// ===========================
// CONSOLE BRANDING
// ===========================

console.log('%c🏝️ Paradise Resort', 'font-size: 24px; font-weight: bold; color: #D4AF37;');
console.log('%cWelcome to Paradise! All systems loaded successfully.', 'font-size: 14px; color: #4A90E2;');
console.log('%c💻 Developed with ❤️', 'font-size: 12px; color: #888;');

// ===========================
// ERROR HANDLING
// ===========================

window.addEventListener('error', (e) => {
    console.error('Error caught:', e.error);
});

// ===========================
// END OF SCRIPT
// ===========================
