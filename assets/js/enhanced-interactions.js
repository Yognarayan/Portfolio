// Enhanced Portfolio JavaScript - Professional Interactive Features

class PortfolioEnhancer {
    constructor() {
        this.isReducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
        this.cursorTrails = [];
        this.init();
    }

    init() {
        this.initCustomCursor();
        this.initThemeToggle();
        this.initNavigation();
        this.initFloatingLabels();
        this.initScrollReveal();
        this.initTypingAnimation();
        this.initRippleEffects();
        this.initFormValidation();
        this.initMobileMenu();
        this.initScrollToTop();
        this.updateCursorTheme();
    }

    // Custom Cursor with Glittering Effect
    initCustomCursor() {
        if (this.isReducedMotion || window.innerWidth <= 768) return;

        // Create following cursor dot
        const cursor = document.createElement('div');
        cursor.className = 'cursor-following';
        document.body.appendChild(cursor);

        let mouseX = 0, mouseY = 0;
        let cursorX = 0, cursorY = 0;
        let lastGlitterTime = 0;

        // Mouse movement handler
        document.addEventListener('mousemove', (e) => {
            mouseX = e.clientX;
            mouseY = e.clientY;

            // Create glitter particles
            const currentTime = Date.now();
            if (currentTime - lastGlitterTime > 100) { // Throttle glitter creation
                this.createGlitterParticle(mouseX, mouseY);
                lastGlitterTime = currentTime;
            }
        });

        // Smooth cursor animation
        const animateCursor = () => {
            const speed = 0.15;
            cursorX += (mouseX - cursorX) * speed;
            cursorY += (mouseY - cursorY) * speed;

            cursor.style.left = (cursorX - 4) + 'px';
            cursor.style.top = (cursorY - 4) + 'px';

            requestAnimationFrame(animateCursor);
        };
        animateCursor();

        // Hover effects
        const hoverElements = document.querySelectorAll('a, button, [data-cursor="hover"]');
        hoverElements.forEach(element => {
            element.addEventListener('mouseenter', () => {
                cursor.classList.add('hovering');
            });
            element.addEventListener('mouseleave', () => {
                cursor.classList.remove('hovering');
            });
        });

        // Hide cursor when leaving window
        document.addEventListener('mouseleave', () => {
            cursor.style.opacity = '0';
        });

        document.addEventListener('mouseenter', () => {
            cursor.style.opacity = '0.6';
        });
    }

    // Create glittering particles
    createGlitterParticle(x, y) {
        const colors = ['#3b82f6', '#60a5fa', '#93c5fd', '#dbeafe'];
        const particle = document.createElement('div');
        
        // Random properties
        const size = Math.random() * 4 + 2; // 2-6px
        const color = colors[Math.floor(Math.random() * colors.length)];
        const offsetX = (Math.random() - 0.5) * 20; // Random offset
        const offsetY = (Math.random() - 0.5) * 20;
        
        particle.className = 'glitter-particle';
        particle.style.width = size + 'px';
        particle.style.height = size + 'px';
        particle.style.background = color;
        particle.style.left = (x + offsetX) + 'px';
        particle.style.top = (y + offsetY) + 'px';
        particle.style.boxShadow = `0 0 6px ${color}`;
        
        document.body.appendChild(particle);
        
        // Remove particle after animation
        setTimeout(() => {
            if (particle.parentNode) {
                particle.parentNode.removeChild(particle);
            }
        }, 800);
    }

    // Dark/Light Theme Toggle with Smooth Transitions
    initThemeToggle() {
        const themeToggle = document.querySelector('.theme-toggle');
        if (!themeToggle) return;

        // Get saved theme or default to light
        const currentTheme = localStorage.getItem('theme') || 'light';
        document.documentElement.setAttribute('data-theme', currentTheme);

        themeToggle.addEventListener('click', () => {
            const currentTheme = document.documentElement.getAttribute('data-theme');
            const newTheme = currentTheme === 'dark' ? 'light' : 'dark';
            
            // Add transition class to body for smooth theme change
            document.body.style.transition = 'background-color 0.3s ease, color 0.3s ease';
            
            document.documentElement.setAttribute('data-theme', newTheme);
            localStorage.setItem('theme', newTheme);
            
            this.updateCursorTheme();
            
            // Remove transition after animation completes
            setTimeout(() => {
                document.body.style.transition = '';
            }, 300);
        });
    }

    updateCursorTheme() {
        const theme = document.documentElement.getAttribute('data-theme');
        const cursor = document.querySelector('.cursor-following');
        
        if (cursor) {
            const color = theme === 'dark' ? '#60a5fa' : '#3b82f6';
            cursor.style.background = color;
            cursor.style.boxShadow = `0 0 10px ${color}`;
        }
    }

    // Enhanced Navigation with Active States
    initNavigation() {
        const navLinks = document.querySelectorAll('.nav-link');
        const sections = document.querySelectorAll('section[id]');

        // Add active state to current page link
        const currentPage = window.location.pathname.split('/').pop() || 'index.html';
        navLinks.forEach(link => {
            const href = link.getAttribute('href');
            if (href && (href.includes(currentPage) || (currentPage === 'index.html' && href === '#home'))) {
                link.classList.add('active');
            }
        });

        // Scroll spy for single page navigation
        if (sections.length > 0) {
            const observerOptions = {
                threshold: 0.3,
                rootMargin: '-80px 0px -80px 0px'
            };

            const observer = new IntersectionObserver((entries) => {
                entries.forEach(entry => {
                    if (entry.isIntersecting) {
                        navLinks.forEach(link => link.classList.remove('active'));
                        const activeLink = document.querySelector(`[href="#${entry.target.id}"]`);
                        if (activeLink) activeLink.classList.add('active');
                    }
                });
            }, observerOptions);

            sections.forEach(section => observer.observe(section));
        }
    }

    // Floating Labels with Smooth Animations
    initFloatingLabels() {
        const floatingGroups = document.querySelectorAll('.floating-label-group');
        
        floatingGroups.forEach(group => {
            const input = group.querySelector('.floating-label-input');
            const label = group.querySelector('.floating-label');
            
            if (!input || !label) return;

            // Handle input events
            const handleInput = () => {
                if (input.value.trim() !== '' || input === document.activeElement) {
                    label.classList.add('active');
                } else {
                    label.classList.remove('active');
                }
            };

            // Handle focus events
            input.addEventListener('focus', () => {
                label.classList.add('active');
            });

            input.addEventListener('blur', () => {
                if (input.value.trim() === '') {
                    label.classList.remove('active');
                }
            });

            input.addEventListener('input', handleInput);
            
            // Initial check
            handleInput();
        });
    }

    // Scroll Reveal Animation
    initScrollReveal() {
        if (this.isReducedMotion) {
            document.querySelectorAll('.scroll-reveal').forEach(el => {
                el.classList.add('revealed');
            });
            return;
        }

        const observerOptions = {
            threshold: 0.1,
            rootMargin: '0px 0px -50px 0px'
        };

        const observer = new IntersectionObserver((entries) => {
            entries.forEach(entry => {
                if (entry.isIntersecting) {
                    entry.target.classList.add('revealed');
                }
            });
        }, observerOptions);

        document.querySelectorAll('.scroll-reveal').forEach(el => {
            observer.observe(el);
        });
    }

    // Clean Professional Typing Animation
    initTypingAnimation() {
        const typingElements = document.querySelectorAll('.typing-text');
        
        typingElements.forEach(element => {
            const text = element.textContent;
            element.textContent = '';
            
            let i = 0;
            const typeWriter = () => {
                if (i < text.length) {
                    element.textContent += text.charAt(i);
                    i++;
                    setTimeout(typeWriter, 50);
                }
            };
            
            // Start typing animation when element is visible
            const observer = new IntersectionObserver((entries) => {
                entries.forEach(entry => {
                    if (entry.isIntersecting) {
                        setTimeout(typeWriter, 500);
                        observer.unobserve(entry.target);
                    }
                });
            });
            
            observer.observe(element);
        });
    }

    // Button Ripple Effects
    initRippleEffects() {
        const buttons = document.querySelectorAll('.btn-modern, .modern-button');
        
        buttons.forEach(button => {
            button.addEventListener('click', (e) => {
                const rect = button.getBoundingClientRect();
                const x = e.clientX - rect.left;
                const y = e.clientY - rect.top;
                
                const ripple = document.createElement('span');
                ripple.style.position = 'absolute';
                ripple.style.borderRadius = '50%';
                ripple.style.background = 'rgba(255, 255, 255, 0.4)';
                ripple.style.left = x + 'px';
                ripple.style.top = y + 'px';
                ripple.style.width = '0';
                ripple.style.height = '0';
                ripple.style.pointerEvents = 'none';
                ripple.style.transform = 'translate(-50%, -50%)';
                ripple.style.animation = 'ripple 0.6s ease-out';
                
                button.appendChild(ripple);
                
                setTimeout(() => {
                    ripple.remove();
                }, 600);
            });
        });
        
        // Add ripple animation to CSS
        if (!document.querySelector('#ripple-styles')) {
            const style = document.createElement('style');
            style.id = 'ripple-styles';
            style.textContent = `
                @keyframes ripple {
                    0% {
                        width: 0;
                        height: 0;
                        opacity: 1;
                    }
                    100% {
                        width: 200px;
                        height: 200px;
                        opacity: 0;
                    }
                }
            `;
            document.head.appendChild(style);
        }
    }

    // Enhanced Form Validation
    initFormValidation() {
        const forms = document.querySelectorAll('.modern-form, form');
        
        forms.forEach(form => {
            const inputs = form.querySelectorAll('input, textarea, select');
            
            inputs.forEach(input => {
                // Real-time validation
                input.addEventListener('blur', () => this.validateField(input));
                input.addEventListener('input', () => {
                    if (input.classList.contains('error')) {
                        this.validateField(input);
                    }
                });
            });
            
            // Form submission
            form.addEventListener('submit', (e) => {
                e.preventDefault();
                let isValid = true;
                
                inputs.forEach(input => {
                    if (!this.validateField(input)) {
                        isValid = false;
                    }
                });
                
                if (isValid) {
                    this.handleFormSubmission(form);
                }
            });
        });
    }

    validateField(input) {
        const value = input.value.trim();
        const type = input.type;
        let isValid = true;
        let errorMessage = '';

        // Required field validation
        if (input.hasAttribute('required') && !value) {
            isValid = false;
            errorMessage = 'This field is required';
        }
        
        // Email validation
        else if (type === 'email' && value) {
            const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
            if (!emailRegex.test(value)) {
                isValid = false;
                errorMessage = 'Please enter a valid email address';
            }
        }
        
        // Name validation
        else if (input.name === 'fullName' && value && value.length < 2) {
            isValid = false;
            errorMessage = 'Name must be at least 2 characters long';
        }
        
        // Age validation
        else if (type === 'number' && input.name === 'userAge' && value) {
            const age = parseInt(value);
            if (age < 13 || age > 120) {
                isValid = false;
                errorMessage = 'Age must be between 13 and 120';
            }
        }

        // Update UI
        if (isValid) {
            input.classList.remove('error');
            this.removeErrorMessage(input);
        } else {
            input.classList.add('error');
            this.showErrorMessage(input, errorMessage);
        }

        return isValid;
    }

    showErrorMessage(input, message) {
        this.removeErrorMessage(input);
        
        const errorElement = document.createElement('div');
        errorElement.className = 'error-message';
        errorElement.textContent = message;
        errorElement.style.cssText = `
            color: var(--error);
            font-size: var(--text-sm);
            margin-top: var(--space-1);
            animation: fadeIn 0.3s ease;
        `;
        
        input.parentNode.appendChild(errorElement);
    }

    removeErrorMessage(input) {
        const existingError = input.parentNode.querySelector('.error-message');
        if (existingError) {
            existingError.remove();
        }
    }

    handleFormSubmission(form) {
        const formData = new FormData(form);
        const data = Object.fromEntries(formData.entries());
        
        // Add loading state
        const submitButton = form.querySelector('[type="submit"]');
        const originalText = submitButton.textContent;
        submitButton.textContent = 'Submitting...';
        submitButton.disabled = true;
        submitButton.classList.add('loading');
        
        // Simulate form submission
        setTimeout(() => {
            console.log('Form submitted:', data);
            
            // Show success message
            this.showNotification('Form submitted successfully!', 'success');
            
            // Reset form
            form.reset();
            
            // Reset floating labels
            form.querySelectorAll('.floating-label').forEach(label => {
                label.classList.remove('active');
            });
            
            // Reset button
            submitButton.textContent = originalText;
            submitButton.disabled = false;
            submitButton.classList.remove('loading');
            
        }, 2000);
    }

    showNotification(message, type = 'info') {
        const notification = document.createElement('div');
        notification.className = `notification notification-${type}`;
        notification.textContent = message;
        notification.style.cssText = `
            position: fixed;
            top: 100px;
            right: 20px;
            background: ${type === 'success' ? 'var(--success)' : 'var(--accent-primary)'};
            color: white;
            padding: var(--space-4) var(--space-6);
            border-radius: var(--radius-lg);
            box-shadow: 0 10px 25px rgba(0,0,0,0.2);
            z-index: 10000;
            animation: slideIn 0.3s ease;
        `;
        
        document.body.appendChild(notification);
        
        setTimeout(() => {
            notification.style.animation = 'slideOut 0.3s ease';
            setTimeout(() => notification.remove(), 300);
        }, 3000);
    }

    // Mobile Menu
    initMobileMenu() {
        const menuToggle = document.querySelector('.mobile-menu-toggle');
        const navLinks = document.querySelector('.nav-links');
        
        if (!menuToggle || !navLinks) return;
        
        menuToggle.addEventListener('click', () => {
            navLinks.classList.toggle('active');
            menuToggle.classList.toggle('active');
        });
        
        // Close menu when clicking on a link
        navLinks.addEventListener('click', (e) => {
            if (e.target.matches('a')) {
                navLinks.classList.remove('active');
                menuToggle.classList.remove('active');
            }
        });
    }

    // Scroll to Top
    initScrollToTop() {
        const scrollToTop = document.createElement('button');
        scrollToTop.className = 'scroll-to-top';
        scrollToTop.innerHTML = '↑';
        scrollToTop.style.cssText = `
            position: fixed;
            bottom: 30px;
            right: 30px;
            width: 50px;
            height: 50px;
            border-radius: 50%;
            background: var(--accent-primary);
            color: white;
            border: none;
            font-size: 20px;
            cursor: pointer;
            opacity: 0;
            visibility: hidden;
            transition: all 0.3s ease;
            z-index: 1000;
            box-shadow: 0 4px 12px rgba(59, 130, 246, 0.3);
        `;
        
        document.body.appendChild(scrollToTop);
        
        // Show/hide based on scroll position
        window.addEventListener('scroll', () => {
            if (window.pageYOffset > 300) {
                scrollToTop.style.opacity = '1';
                scrollToTop.style.visibility = 'visible';
            } else {
                scrollToTop.style.opacity = '0';
                scrollToTop.style.visibility = 'hidden';
            }
        });
        
        // Scroll to top functionality
        scrollToTop.addEventListener('click', () => {
            window.scrollTo({
                top: 0,
                behavior: 'smooth'
            });
        });
    }
}

// Utility Functions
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

// Form Conversion Helper
function convertFormToFloatingLabels(formSelector) {
    const form = document.querySelector(formSelector);
    if (!form) return;
    
    // If this form already uses the modern floating-label markup, don't convert again
    if (form.querySelector('.floating-label-group')) {
        return;
    }
    
    const inputs = form.querySelectorAll('input:not([type="checkbox"]):not([type="radio"]), textarea, select');
    
    inputs.forEach(input => {
        // Skip if this input already participates in floating-label behavior
        if (input.classList.contains('floating-label-input') || input.closest('.floating-label-group')) {
            return;
        }
        const label = form.querySelector(`label[for="${input.id}"]`);
        if (!label) return;
        if (label.classList.contains('floating-label')) return;
        
        // Create floating label structure
        const group = document.createElement('div');
        group.className = 'floating-label-group';
        
        // Clone input and add classes
        const newInput = input.cloneNode(true);
        newInput.className = 'floating-label-input';
        newInput.placeholder = ' '; // Required for CSS :placeholder-shown
        
        // Clone label and add classes
        const newLabel = label.cloneNode(true);
        newLabel.className = 'floating-label';
        
        // Insert group before original input
        input.parentNode.insertBefore(group, input);
        
        // Add elements to group
        group.appendChild(newInput);
        group.appendChild(newLabel);
        
        // Remove original elements
        input.remove();
        if (label.parentNode === form) {
            label.remove();
        }
    });
}

// Add notification styles
if (!document.querySelector('#notification-styles')) {
    const style = document.createElement('style');
    style.id = 'notification-styles';
    style.textContent = `
        @keyframes slideIn {
            from {
                transform: translateX(100%);
                opacity: 0;
            }
            to {
                transform: translateX(0);
                opacity: 1;
            }
        }
        
        @keyframes slideOut {
            from {
                transform: translateX(0);
                opacity: 1;
            }
            to {
                transform: translateX(100%);
                opacity: 0;
            }
        }
        
        @keyframes fadeIn {
            from {
                opacity: 0;
                transform: translateY(-10px);
            }
            to {
                opacity: 1;
                transform: translateY(0);
            }
        }
    `;
    document.head.appendChild(style);
}

// Initialize when DOM is loaded
document.addEventListener('DOMContentLoaded', () => {
    const portfolioEnhancer = new PortfolioEnhancer();
    
    // Convert existing forms to floating labels (only for legacy forms without floating-label markup)
    // Pages with modern markup will be ignored by the function guards above
    convertFormToFloatingLabels('#bootstrapContactForm');
    convertFormToFloatingLabels('.contact-form');
    // The JavaScript demo form already uses floating label markup, avoid double conversion
    // convertFormToFloatingLabels('#validationForm');
    
    // Re-initialize floating labels after conversion
    setTimeout(() => {
        portfolioEnhancer.initFloatingLabels();
    }, 100);
});

// Export for external use
window.PortfolioEnhancer = PortfolioEnhancer;
window.convertFormToFloatingLabels = convertFormToFloatingLabels;
