// Portfolio JavaScript - Handles all interactions and animations

// Animated Role Text Data
const roles = [
    { text: "UI/UX Designer", lang: "en" },
    { text: "デザイナー", lang: "ja" },
    { text: "ユーザー体験", lang: "ja" },
    { text: "インターフェース", lang: "ja" },
    { text: "創造者", lang: "ja" }
];

// Global Variables
let currentRoleIndex = 0;
let animationFrame;
let isAnimating = false;

// DOM Content Loaded Event
document.addEventListener('DOMContentLoaded', function() {
    initializePortfolio();
});

// Initialize Portfolio
function initializePortfolio() {
    setupNavigation();
    setupAnimatedRoleText();
    setupScrollAnimations();
    setupIntersectionObserver();
    setupContactForm();
    setupProjectCards();
    addViewportAnimations();
    setupSmoothScrolling();
}

// Navigation Setup
function setupNavigation() {
    const navToggle = document.getElementById('navToggle');
    const navMenu = document.getElementById('navMenu');
    const navLinks = document.querySelectorAll('.nav-link');

    // Mobile menu toggle
    if (navToggle) {
        navToggle.addEventListener('click', function() {
            navMenu.classList.toggle('active');
            navToggle.classList.toggle('active');
        });
    }

    // Navigation link clicks
    navLinks.forEach(link => {
        link.addEventListener('click', function(e) {
            e.preventDefault();
            const targetId = this.getAttribute('href');
            const targetSection = document.querySelector(targetId);
            
            if (targetSection) {
                // Remove active class from all links
                navLinks.forEach(l => l.classList.remove('active'));
                // Add active class to clicked link
                this.classList.add('active');
                
                // Smooth scroll to section
                targetSection.scrollIntoView({
                    behavior: 'smooth',
                    block: 'start'
                });
                
                // Close mobile menu if open
                if (navMenu.classList.contains('active')) {
                    navMenu.classList.remove('active');
                    navToggle.classList.remove('active');
                }
            }
        });
    });

    // Update active nav link on scroll
    window.addEventListener('scroll', updateActiveNavLink);
}

// Update Active Navigation Link
function updateActiveNavLink() {
    const sections = document.querySelectorAll('section[id]');
    const navLinks = document.querySelectorAll('.nav-link');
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

// Animated Role Text Setup
function setupAnimatedRoleText() {
    const roleElement = document.getElementById('animatedRole');
    if (!roleElement) return;

    // Initial setup
    roleElement.textContent = roles[0].text;
    roleElement.style.fontWeight = roles[0].lang === 'en' ? '700' : '400';

    // Start animation cycle
    setTimeout(() => {
        animateRoleText();
    }, 2000);
}

// Animate Role Text
function animateRoleText() {
    if (isAnimating) return;
    
    const roleElement = document.getElementById('animatedRole');
    if (!roleElement) return;

    isAnimating = true;
    
    // Fade out current text
    roleElement.style.opacity = '0';
    roleElement.style.transform = 'translateY(20px)';
    
    setTimeout(() => {
        // Change to next role
        currentRoleIndex = (currentRoleIndex + 1) % roles.length;
        const currentRole = roles[currentRoleIndex];
        
        // Update text and styling
        roleElement.textContent = currentRole.text;
        roleElement.style.fontWeight = currentRole.lang === 'en' ? '700' : '400';
        
        // Fade in new text
        roleElement.style.opacity = '1';
        roleElement.style.transform = 'translateY(0)';
        
        isAnimating = false;
        
        // Schedule next animation
        setTimeout(() => {
            animateRoleText();
        }, 3000);
    }, 500);
}

// Scroll Animations Setup
function setupScrollAnimations() {
    // Add scroll-triggered animations to elements
    const observerOptions = {
        threshold: 0.1,
        rootMargin: '0px 0px -50px 0px'
    };

    const observer = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                entry.target.classList.add('animate-in');
            }
        });
    }, observerOptions);

    // Observe elements for animation
    const animatedElements = document.querySelectorAll('.section-header, .about-text, .about-image, .project-card, .skill-card, .contact-item');
    animatedElements.forEach(el => observer.observe(el));
}

// Intersection Observer for Advanced Animations
function setupIntersectionObserver() {
    const observerOptions = {
        threshold: 0.1,
        rootMargin: '0px 0px -100px 0px'
    };

    const observer = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                // Trigger specific animations based on element class
                if (entry.target.classList.contains('about-particle')) {
                    entry.target.style.animationPlayState = 'running';
                }
                
                if (entry.target.classList.contains('portfolio-particle')) {
                    entry.target.style.animationPlayState = 'running';
                }
                
                if (entry.target.classList.contains('skill-card')) {
                    entry.target.style.opacity = '1';
                    entry.target.style.transform = 'translateY(0) scale(1)';
                }
            }
        });
    }, observerOptions);

    // Observe animated elements
    const particleElements = document.querySelectorAll('.about-particle, .portfolio-particle');
    const skillCards = document.querySelectorAll('.skill-card');
    
    [...particleElements, ...skillCards].forEach(el => observer.observe(el));
}

// Project Cards Setup
function setupProjectCards() {
    const projectCards = document.querySelectorAll('.project-card');
    
    projectCards.forEach((card, index) => {
        // Add staggered animation delay
        card.style.animationDelay = `${0.2 + (index * 0.1)}s`;
        
        // Enhanced hover effects
        card.addEventListener('mouseenter', function() {
            // Add dynamic glow effect
            this.style.boxShadow = '0 25px 50px rgba(59, 130, 246, 0.2), 0 0 30px rgba(59, 130, 246, 0.1)';
            
            // Animate project tags
            const tags = this.querySelectorAll('.tag');
            tags.forEach((tag, tagIndex) => {
                setTimeout(() => {
                    tag.style.transform = 'scale(1.1) rotate(5deg)';
                    tag.style.background = 'var(--primary)';
                    tag.style.color = 'var(--primary-foreground)';
                }, tagIndex * 50);
            });
        });
        
        card.addEventListener('mouseleave', function() {
            // Reset effects
            this.style.boxShadow = '';
            
            // Reset tags
            const tags = this.querySelectorAll('.tag');
            tags.forEach(tag => {
                tag.style.transform = '';
                tag.style.background = '';
                tag.style.color = '';
            });
        });
        
        // Project button click handler
        const projectBtn = card.querySelector('.project-btn');
        if (projectBtn) {
            projectBtn.addEventListener('click', function() {
                // Add click animation
                this.style.transform = 'scale(0.95)';
                setTimeout(() => {
                    this.style.transform = '';
                }, 150);
                
                // You can add project modal or navigation logic here
                console.log('Project button clicked for:', card.querySelector('.project-title').textContent);
            });
        }
    });
}

// Contact Form Setup
function setupContactForm() {
    const contactForm = document.querySelector('.contact-form');
    if (!contactForm) return;

    contactForm.addEventListener('submit', function(e) {
        e.preventDefault();
        
        // Get form data
        const formData = new FormData(this);
        const formObject = {};
        formData.forEach((value, key) => {
            formObject[key] = value;
        });
        
        // Show loading state
        const submitBtn = this.querySelector('button[type="submit"]');
        const originalText = submitBtn.textContent;
        submitBtn.textContent = 'Sending...';
        submitBtn.disabled = true;
        
        // Simulate form submission (replace with actual form handling)
        setTimeout(() => {
            // Reset form
            this.reset();
            
            // Show success message
            submitBtn.textContent = 'Message Sent!';
            submitBtn.style.background = '#10b981';
            
            // Reset button after delay
            setTimeout(() => {
                submitBtn.textContent = originalText;
                submitBtn.style.background = '';
                submitBtn.disabled = false;
            }, 3000);
            
            console.log('Form submitted:', formObject);
        }, 2000);
    });

    // Enhanced form field animations
    const formInputs = contactForm.querySelectorAll('input, textarea');
    formInputs.forEach(input => {
        input.addEventListener('focus', function() {
            this.parentElement.style.transform = 'translateY(-2px)';
            this.style.borderColor = 'var(--primary)';
            this.style.boxShadow = '0 0 0 3px rgba(59, 130, 246, 0.1)';
        });
        
        input.addEventListener('blur', function() {
            this.parentElement.style.transform = '';
            if (!this.value) {
                this.style.borderColor = '';
                this.style.boxShadow = '';
            }
        });
    });
}

// Viewport Animations
function addViewportAnimations() {
    // Add CSS animations via JavaScript for better control
    const style = document.createElement('style');
    style.textContent = `
        .animate-in {
            animation: fadeInUp 0.8s ease-out forwards;
        }
        
        .animate-in-left {
            animation: fadeInLeft 0.8s ease-out forwards;
        }
        
        .animate-in-right {
            animation: fadeInRight 0.8s ease-out forwards;
        }
        
        @keyframes fadeInUp {
            from {
                opacity: 0;
                transform: translateY(30px);
            }
            to {
                opacity: 1;
                transform: translateY(0);
            }
        }
        
        @keyframes fadeInLeft {
            from {
                opacity: 0;
                transform: translateX(-50px);
            }
            to {
                opacity: 1;
                transform: translateX(0);
            }
        }
        
        @keyframes fadeInRight {
            from {
                opacity: 0;
                transform: translateX(50px);
            }
            to {
                opacity: 1;
                transform: translateX(0);
            }
        }
    `;
    document.head.appendChild(style);
}

// Smooth Scrolling Setup
function setupSmoothScrolling() {
    // Handle smooth scrolling for anchor links
    document.querySelectorAll('a[href^="#"]').forEach(anchor => {
        anchor.addEventListener('click', function(e) {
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

// Utility Functions
function scrollToSection(sectionId) {
    const section = document.getElementById(sectionId);
    if (section) {
        section.scrollIntoView({
            behavior: 'smooth',
            block: 'start'
        });
    }
}

// Enhanced Skill Card Interactions
function setupSkillCardInteractions() {
    const skillCards = document.querySelectorAll('.skill-card');
    
    skillCards.forEach(card => {
        card.addEventListener('mouseenter', function() {
            // 3D tilt effect
            this.style.transform = 'translateY(-5px) rotateY(5deg) scale(1.05)';
            
            // Icon animation
            const icon = this.querySelector('.skill-icon');
            if (icon) {
                icon.style.transform = 'scale(1.3) rotate(10deg)';
            }
            
            // Glow effect
            this.style.boxShadow = '0 0 20px rgba(59, 130, 246, 0.5)';
        });
        
        card.addEventListener('mouseleave', function() {
            this.style.transform = '';
            
            const icon = this.querySelector('.skill-icon');
            if (icon) {
                icon.style.transform = '';
            }
            
            this.style.boxShadow = '';
        });
    });
}

// Particle System Enhancement
function enhanceParticleSystem() {
    // Add dynamic particle generation
    const particleContainers = document.querySelectorAll('.about-particles, .portfolio-particles');
    
    particleContainers.forEach(container => {
        // Create additional particles dynamically
        for (let i = 0; i < 5; i++) {
            const particle = document.createElement('div');
            particle.className = container.classList.contains('about-particles') 
                ? 'about-particle' 
                : 'portfolio-particle';
            
            particle.style.left = Math.random() * 100 + '%';
            particle.style.top = Math.random() * 100 + '%';
            particle.style.animationDelay = Math.random() * 5 + 's';
            particle.style.animationDuration = (5 + Math.random() * 3) + 's';
            
            container.appendChild(particle);
        }
    });
}

// Performance Optimizations
function optimizeAnimations() {
    // Pause animations when not in viewport
    const observer = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
            const animatedElements = entry.target.querySelectorAll('[style*="animation"]');
            animatedElements.forEach(el => {
                if (entry.isIntersecting) {
                    el.style.animationPlayState = 'running';
                } else {
                    el.style.animationPlayState = 'paused';
                }
            });
        });
    });

    // Observe sections
    document.querySelectorAll('section').forEach(section => {
        observer.observe(section);
    });
}

// Responsive Adjustments
function handleResponsiveAdjustments() {
    function adjustForViewport() {
        const isMobile = window.innerWidth < 768;
        const isTablet = window.innerWidth < 1024;
        
        // Adjust animations for mobile
        if (isMobile) {
            // Reduce animation complexity on mobile
            document.body.classList.add('mobile-view');
            
            // Simplify particle animations
            const particles = document.querySelectorAll('.about-particle, .portfolio-particle');
            particles.forEach((particle, index) => {
                if (index > 8) { // Hide extra particles on mobile
                    particle.style.display = 'none';
                }
            });
        } else {
            document.body.classList.remove('mobile-view');
            
            // Restore particles
            const particles = document.querySelectorAll('.about-particle, .portfolio-particle');
            particles.forEach(particle => {
                particle.style.display = '';
            });
        }
    }

    // Initial adjustment
    adjustForViewport();
    
    // Listen for resize
    let resizeTimeout;
    window.addEventListener('resize', function() {
        clearTimeout(resizeTimeout);
        resizeTimeout = setTimeout(adjustForViewport, 250);
    });
}

// Initialize Enhanced Features
function initializeEnhancedFeatures() {
    setupSkillCardInteractions();
    enhanceParticleSystem();
    optimizeAnimations();
    handleResponsiveAdjustments();
}

// Load enhanced features after initial load
window.addEventListener('load', function() {
    setTimeout(initializeEnhancedFeatures, 500);
});

// Keyboard Navigation
document.addEventListener('keydown', function(e) {
    // ESC key to close mobile menu
    if (e.key === 'Escape') {
        const navMenu = document.getElementById('navMenu');
        const navToggle = document.getElementById('navToggle');
        if (navMenu && navMenu.classList.contains('active')) {
            navMenu.classList.remove('active');
            navToggle.classList.remove('active');
        }
    }
    
    // Arrow keys for section navigation
    if (e.key === 'ArrowDown' && e.ctrlKey) {
        e.preventDefault();
        navigateToNextSection();
    }
    
    if (e.key === 'ArrowUp' && e.ctrlKey) {
        e.preventDefault();
        navigateToPrevSection();
    }
});

// Section Navigation Functions
function navigateToNextSection() {
    const sections = document.querySelectorAll('section[id]');
    const currentSection = getCurrentSection();
    const currentIndex = Array.from(sections).findIndex(section => section.id === currentSection);
    
    if (currentIndex < sections.length - 1) {
        sections[currentIndex + 1].scrollIntoView({ behavior: 'smooth' });
    }
}

function navigateToPrevSection() {
    const sections = document.querySelectorAll('section[id]');
    const currentSection = getCurrentSection();
    const currentIndex = Array.from(sections).findIndex(section => section.id === currentSection);
    
    if (currentIndex > 0) {
        sections[currentIndex - 1].scrollIntoView({ behavior: 'smooth' });
    }
}

function getCurrentSection() {
    const sections = document.querySelectorAll('section[id]');
    const scrollPosition = window.scrollY + 100;
    
    for (let section of sections) {
        const sectionTop = section.offsetTop;
        const sectionHeight = section.offsetHeight;
        
        if (scrollPosition >= sectionTop && scrollPosition < sectionTop + sectionHeight) {
            return section.id;
        }
    }
    
    return sections[0].id;
}

// Loading Animation
function showLoadingAnimation() {
    // Add loading overlay
    const loadingOverlay = document.createElement('div');
    loadingOverlay.id = 'loading-overlay';
    loadingOverlay.innerHTML = `
        <div class="loading-content">
            <div class="loading-spinner"></div>
            <div class="loading-text">Loading Portfolio...</div>
        </div>
    `;
    
    // Add loading styles
    const loadingStyles = `
        #loading-overlay {
            position: fixed;
            top: 0;
            left: 0;
            right: 0;
            bottom: 0;
            background: var(--background);
            display: flex;
            align-items: center;
            justify-content: center;
            z-index: 9999;
            opacity: 1;
            transition: opacity 0.5s ease;
        }
        
        .loading-content {
            text-align: center;
        }
        
        .loading-spinner {
            width: 40px;
            height: 40px;
            border: 3px solid rgba(59, 130, 246, 0.1);
            border-top: 3px solid var(--primary);
            border-radius: 50%;
            animation: spin 1s linear infinite;
            margin: 0 auto 1rem;
        }
        
        .loading-text {
            font-size: 1.125rem;
            color: var(--muted-foreground);
        }
        
        @keyframes spin {
            0% { transform: rotate(0deg); }
            100% { transform: rotate(360deg); }
        }
    `;
    
    const style = document.createElement('style');
    style.textContent = loadingStyles;
    document.head.appendChild(style);
    document.body.appendChild(loadingOverlay);
    
    // Hide loading overlay after page load
    window.addEventListener('load', function() {
        setTimeout(() => {
            loadingOverlay.style.opacity = '0';
            setTimeout(() => {
                loadingOverlay.remove();
                style.remove();
            }, 500);
        }, 1000);
    });
}

// Initialize loading animation
if (document.readyState === 'loading') {
    showLoadingAnimation();
}

// Console Welcome Message
console.log(`
🎨 Welcome to Arkar Nay Naing's Portfolio
🚀 Built with HTML, CSS, and JavaScript
💫 Featuring cyberpunk animations and modern design
📧 Contact: arkarnaynaing1058@gmail.com
`);

// Export functions for global access
window.scrollToSection = scrollToSection;