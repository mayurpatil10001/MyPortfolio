// ========================================
// PORTFOLIO WEBSITE - INTERACTIVE FEATURES
// ========================================

// Wait for DOM to be fully loaded
document.addEventListener('DOMContentLoaded', function() {
    
    // ========================================
    // NAVIGATION
    // ========================================
    
    const navbar = document.getElementById('navbar');
    const navToggle = document.getElementById('navToggle');
    const navMenu = document.getElementById('navMenu');
    const navLinks = document.querySelectorAll('.nav-link');
    
    let lastScrollTop = 0;
    let ticking = false;
    
    // Sticky navbar with hide/show on scroll
    window.addEventListener('scroll', function() {
        if (!ticking) {
            window.requestAnimationFrame(function() {
                handleScroll();
                ticking = false;
            });
            ticking = true;
        }
    });
    
    function handleScroll() {
        const scrollTop = window.pageYOffset || document.documentElement.scrollTop;
        
        // Show/hide navbar based on scroll direction
        if (scrollTop > lastScrollTop && scrollTop > 100) {
            navbar.classList.add('hidden');
            navbar.classList.remove('visible');
        } else {
            navbar.classList.remove('hidden');
            navbar.classList.add('visible');
        }
        
        lastScrollTop = scrollTop <= 0 ? 0 : scrollTop;
        
        // Update active nav link based on scroll position
        updateActiveNavLink();
        
        // Show/hide scroll to top button
        updateScrollToTopButton();
        
        // Animate elements on scroll
        animateOnScroll();
    }
    
    // Mobile menu toggle
    navToggle.addEventListener('click', function() {
        navToggle.classList.toggle('active');
        navMenu.classList.toggle('active');
    });
    
    // Close mobile menu when clicking on a link
    navLinks.forEach(link => {
        link.addEventListener('click', function() {
            navToggle.classList.remove('active');
            navMenu.classList.remove('active');
        });
    });
    
    // Update active nav link based on scroll position
    function updateActiveNavLink() {
        const sections = document.querySelectorAll('section[id]');
        const scrollPosition = window.scrollY + 100;
        
        sections.forEach(section => {
            const sectionTop = section.offsetTop;
            const sectionHeight = section.offsetHeight;
            const sectionId = section.getAttribute('id');
            
            if (scrollPosition >= sectionTop && scrollPosition < sectionTop + sectionHeight) {
                navLinks.forEach(link => {
                    link.classList.remove('active');
                    if (link.getAttribute('href') === `#${sectionId}`) {
                        link.classList.add('active');
                    }
                });
            }
        });
    }
    
    // Smooth scroll for anchor links
    document.querySelectorAll('a[href^="#"]').forEach(anchor => {
        anchor.addEventListener('click', function(e) {
            const href = this.getAttribute('href');
            if (href !== '#' && href.length > 1) {
                e.preventDefault();
                const target = document.querySelector(href);
                if (target) {
                    const offsetTop = target.offsetTop - 80;
                    window.scrollTo({
                        top: offsetTop,
                        behavior: 'smooth'
                    });
                }
            }
        });
    });
    
    // ========================================
    // HERO SECTION - TYPING ANIMATION
    // ========================================
    
    const typingText = document.getElementById('typingText');
    const phrases = [
        'AI/ML Engineer',
        'Self-Taught Problem Solver',
        'Computer Vision Specialist',
        'NLP Expert',
        'Financial ML Engineer',
        'Full-Stack AI Developer'
    ];
    
    let phraseIndex = 0;
    let charIndex = 0;
    let isDeleting = false;
    let typingSpeed = 100;
    
    function typeEffect() {
        const currentPhrase = phrases[phraseIndex];
        
        if (isDeleting) {
            typingText.textContent = currentPhrase.substring(0, charIndex - 1);
            charIndex--;
            typingSpeed = 50;
        } else {
            typingText.textContent = currentPhrase.substring(0, charIndex + 1);
            charIndex++;
            typingSpeed = 100;
        }
        
        if (!isDeleting && charIndex === currentPhrase.length) {
            // Pause at end of phrase
            typingSpeed = 2000;
            isDeleting = true;
        } else if (isDeleting && charIndex === 0) {
            isDeleting = false;
            phraseIndex = (phraseIndex + 1) % phrases.length;
            typingSpeed = 500;
        }
        
        setTimeout(typeEffect, typingSpeed);
    }
    
    // Start typing animation
    typeEffect();
    
    // ========================================
    // COUNTER ANIMATIONS
    // ========================================
    
    const counters = document.querySelectorAll('.counter');
    const counterSpeed = 200; // Lower is faster
    
    const observerOptions = {
        threshold: 0.5,
        rootMargin: '0px'
    };
    
    const counterObserver = new IntersectionObserver(function(entries) {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                const counter = entry.target;
                animateCounter(counter);
                counterObserver.unobserve(counter);
            }
        });
    }, observerOptions);
    
    counters.forEach(counter => {
        counterObserver.observe(counter);
    });
    
    function animateCounter(counter) {
        const target = parseInt(counter.getAttribute('data-target'));
        const increment = target / counterSpeed;
        let current = 0;
        
        const updateCounter = () => {
            current += increment;
            if (current < target) {
                counter.textContent = Math.ceil(current);
                requestAnimationFrame(updateCounter);
            } else {
                counter.textContent = target;
            }
        };
        
        updateCounter();
    }
    
    // ========================================
    // SCROLL ANIMATIONS
    // ========================================
    
    const fadeElements = document.querySelectorAll('.fade-in');
    
    const fadeObserver = new IntersectionObserver(function(entries) {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                entry.target.classList.add('visible');
                fadeObserver.unobserve(entry.target);
            }
        });
    }, {
        threshold: 0.1,
        rootMargin: '0px 0px -50px 0px'
    });
    
    fadeElements.forEach(element => {
        fadeObserver.observe(element);
    });
    
    function animateOnScroll() {
        // Additional scroll-based animations can be added here
    }
    
    // ========================================
    // SCROLL TO TOP BUTTON
    // ========================================
    
    const scrollToTopBtn = document.getElementById('scrollToTop');
    
    function updateScrollToTopButton() {
        if (window.pageYOffset > 300) {
            scrollToTopBtn.classList.add('visible');
        } else {
            scrollToTopBtn.classList.remove('visible');
        }
    }
    
    scrollToTopBtn.addEventListener('click', function() {
        window.scrollTo({
            top: 0,
            behavior: 'smooth'
        });
    });
    
    // ========================================
    // FLOATING RESUME BUTTON
    // ========================================
    
    const floatingResumeBtn = document.getElementById('floatingResume');
    
    // Hide floating button when in resume section
    window.addEventListener('scroll', function() {
        const resumeSection = document.getElementById('resume');
        if (resumeSection) {
            const rect = resumeSection.getBoundingClientRect();
            if (rect.top <= window.innerHeight && rect.bottom >= 0) {
                floatingResumeBtn.style.opacity = '0';
                floatingResumeBtn.style.pointerEvents = 'none';
            } else {
                floatingResumeBtn.style.opacity = '1';
                floatingResumeBtn.style.pointerEvents = 'auto';
            }
        }
    });
    
    // ========================================
    // CONTACT FORM
    // ========================================
    
    const contactForm = document.getElementById('contactForm');
    const formMessage = document.getElementById('formMessage');
    
    contactForm.addEventListener('submit', function(e) {
        e.preventDefault();
        
        // Get form data
        const formData = {
            name: document.getElementById('name').value,
            email: document.getElementById('email').value,
            company: document.getElementById('company').value,
            message: document.getElementById('message').value,
            hiring: document.getElementById('hiring').checked
        };
        
        // Validate form
        if (!formData.name || !formData.email || !formData.message) {
            showFormMessage('Please fill in all required fields.', 'error');
            return;
        }
        
        // Email validation
        const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
        if (!emailRegex.test(formData.email)) {
            showFormMessage('Please enter a valid email address.', 'error');
            return;
        }
        
        // Simulate form submission (replace with actual backend integration)
        submitForm(formData);
    });
    
    function submitForm(formData) {
        // Show loading state
        const submitBtn = contactForm.querySelector('.form-submit');
        const originalText = submitBtn.textContent;
        submitBtn.textContent = 'Sending...';
        submitBtn.disabled = true;
        
        // Simulate API call (replace with actual endpoint)
        setTimeout(() => {
            // Success
            showFormMessage('Thank you for your message! I\'ll get back to you within 24 hours.', 'success');
            contactForm.reset();
            submitBtn.textContent = originalText;
            submitBtn.disabled = false;
            
            // Track form submission (Google Analytics)
            trackEvent('Contact Form', 'Submit', formData.hiring ? 'Hiring' : 'General');
            
            // In production, replace the setTimeout with actual fetch/axios call:
            /*
            fetch('/api/contact', {
                method: 'POST',
                headers: {
                    'Content-Type': 'application/json',
                },
                body: JSON.stringify(formData)
            })
            .then(response => response.json())
            .then(data => {
                showFormMessage('Thank you for your message! I\'ll get back to you within 24 hours.', 'success');
                contactForm.reset();
            })
            .catch(error => {
                showFormMessage('Oops! Something went wrong. Please try again or email me directly.', 'error');
            })
            .finally(() => {
                submitBtn.textContent = originalText;
                submitBtn.disabled = false;
            });
            */
        }, 1500);
    }
    
    function showFormMessage(message, type) {
        formMessage.textContent = message;
        formMessage.style.display = 'block';
        formMessage.style.padding = '1rem';
        formMessage.style.borderRadius = '8px';
        formMessage.style.marginTop = '1rem';
        
        if (type === 'success') {
            formMessage.style.background = 'rgba(6, 255, 165, 0.1)';
            formMessage.style.border = '1px solid var(--accent-cyan)';
            formMessage.style.color = 'var(--accent-cyan)';
        } else {
            formMessage.style.background = 'rgba(255, 100, 100, 0.1)';
            formMessage.style.border = '1px solid #ff6464';
            formMessage.style.color = '#ff6464';
        }
        
        // Hide message after 5 seconds
        setTimeout(() => {
            formMessage.style.display = 'none';
        }, 5000);
    }
    
    // ========================================
    // ANALYTICS TRACKING
    // ========================================
    
    function trackEvent(category, action, label) {
        // Google Analytics 4 event tracking
        if (typeof gtag !== 'undefined') {
            gtag('event', action, {
                'event_category': category,
                'event_label': label
            });
        }
        
        // Console log for development
        console.log(`Event tracked: ${category} - ${action} - ${label}`);
    }
    
    // Track resume downloads
    const resumeLinks = document.querySelectorAll('a[href*="Resume.pdf"]');
    resumeLinks.forEach(link => {
        link.addEventListener('click', function() {
            trackEvent('Resume', 'Download', 'PDF');
        });
    });
    
    // Track project clicks
    const projectLinks = document.querySelectorAll('.project-link');
    projectLinks.forEach(link => {
        link.addEventListener('click', function() {
            const projectTitle = this.closest('.project-card').querySelector('.project-title').textContent;
            trackEvent('Project', 'Click', projectTitle);
        });
    });
    
    // Track social media clicks
    const socialLinks = document.querySelectorAll('.social-link');
    socialLinks.forEach(link => {
        link.addEventListener('click', function() {
            const platform = this.getAttribute('aria-label');
            trackEvent('Social Media', 'Click', platform);
        });
    });
    
    // Track time on page
    let timeOnPage = 0;
    setInterval(() => {
        timeOnPage += 10;
        if (timeOnPage % 60 === 0) {
            trackEvent('Engagement', 'Time on Page', `${timeOnPage} seconds`);
        }
    }, 10000);
    
    // ========================================
    // FORM FIELD ENHANCEMENTS
    // ========================================
    
    const formInputs = document.querySelectorAll('.form-input, .form-textarea');
    
    formInputs.forEach(input => {
        // Add floating label effect
        input.addEventListener('focus', function() {
            this.parentElement.classList.add('focused');
        });
        
        input.addEventListener('blur', function() {
            if (!this.value) {
                this.parentElement.classList.remove('focused');
            }
        });
        
        // Real-time validation
        input.addEventListener('input', function() {
            validateField(this);
        });
    });
    
    function validateField(field) {
        const value = field.value.trim();
        
        if (field.hasAttribute('required') && !value) {
            field.style.borderColor = '#ff6464';
            return false;
        }
        
        if (field.type === 'email' && value) {
            const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
            if (!emailRegex.test(value)) {
                field.style.borderColor = '#ff6464';
                return false;
            }
        }
        
        field.style.borderColor = 'var(--accent-blue)';
        return true;
    }
    
    // ========================================
    // PERFORMANCE OPTIMIZATIONS
    // ========================================
    
    // Lazy load images
    const images = document.querySelectorAll('img[data-src]');
    
    const imageObserver = new IntersectionObserver(function(entries) {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                const img = entry.target;
                img.src = img.getAttribute('data-src');
                img.removeAttribute('data-src');
                imageObserver.unobserve(img);
            }
        });
    });
    
    images.forEach(img => {
        imageObserver.observe(img);
    });
    
    // ========================================
    // KEYBOARD NAVIGATION
    // ========================================
    
    // Add keyboard shortcuts
    document.addEventListener('keydown', function(e) {
        // Press 'R' to download resume
        if (e.key === 'r' || e.key === 'R') {
            if (!e.target.matches('input, textarea')) {
                const resumeLink = document.querySelector('a[href*="Resume.pdf"]');
                if (resumeLink) {
                    resumeLink.click();
                }
            }
        }
        
        // Press 'C' to go to contact section
        if (e.key === 'c' || e.key === 'C') {
            if (!e.target.matches('input, textarea')) {
                const contactSection = document.getElementById('contact');
                if (contactSection) {
                    contactSection.scrollIntoView({ behavior: 'smooth' });
                }
            }
        }
        
        // Press 'Escape' to close mobile menu
        if (e.key === 'Escape') {
            navToggle.classList.remove('active');
            navMenu.classList.remove('active');
        }
    });
    
    // ========================================
    // ACCESSIBILITY ENHANCEMENTS
    // ========================================
    
    // Add focus indicators for keyboard navigation
    const focusableElements = document.querySelectorAll('a, button, input, textarea, select');
    
    focusableElements.forEach(element => {
        element.addEventListener('focus', function() {
            this.style.outline = '3px solid var(--accent-blue)';
            this.style.outlineOffset = '2px';
        });
        
        element.addEventListener('blur', function() {
            this.style.outline = '';
            this.style.outlineOffset = '';
        });
    });
    
    // ========================================
    // EASTER EGGS & SPECIAL FEATURES
    // ========================================
    
    // Konami code easter egg (↑ ↑ ↓ ↓ ← → ← → B A)
    let konamiCode = [];
    const konamiSequence = ['ArrowUp', 'ArrowUp', 'ArrowDown', 'ArrowDown', 'ArrowLeft', 'ArrowRight', 'ArrowLeft', 'ArrowRight', 'b', 'a'];
    
    document.addEventListener('keydown', function(e) {
        konamiCode.push(e.key);
        konamiCode = konamiCode.slice(-10);
        
        if (konamiCode.join('') === konamiSequence.join('')) {
            activateEasterEgg();
        }
    });
    
    function activateEasterEgg() {
        // Add special animation or message
        const hero = document.querySelector('.hero');
        hero.style.animation = 'rainbow 2s linear infinite';
        
        // Show special message
        alert('🎉 You found the secret! Thanks for exploring my portfolio with such dedication!');
        
        trackEvent('Easter Egg', 'Activated', 'Konami Code');
    }
    
    // ========================================
    // CONSOLE MESSAGE
    // ========================================
    
    console.log('%c👋 Hello, fellow developer!', 'font-size: 20px; font-weight: bold; color: #00d4ff;');
    console.log('%cInterested in how this portfolio was built?', 'font-size: 14px; color: #8892b0;');
    console.log('%cCheck out the source code on GitHub: https://github.com/mayurpatil10001', 'font-size: 14px; color: #06ffa5;');
    console.log('%cLet\'s connect! 🚀', 'font-size: 14px; font-weight: bold; color: #b625ff;');
    
    // ========================================
    // INITIALIZATION COMPLETE
    // ========================================
    
    console.log('✅ Portfolio initialized successfully');
    trackEvent('Page', 'Load', 'Complete');
});

// ========================================
// UTILITY FUNCTIONS
// ========================================

// Debounce function for performance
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

// Throttle function for scroll events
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

// ========================================
// SERVICE WORKER REGISTRATION (PWA)
// ========================================

if ('serviceWorker' in navigator) {
    window.addEventListener('load', () => {
        // Uncomment when you have a service worker file
        /*
        navigator.serviceWorker.register('/sw.js')
            .then(registration => {
                console.log('ServiceWorker registered:', registration);
            })
            .catch(error => {
                console.log('ServiceWorker registration failed:', error);
            });
        */
    });
}
