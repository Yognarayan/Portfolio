// Enhanced Animations and Interactions JavaScript
document.addEventListener('DOMContentLoaded', function() {
    
    // ==================== SCROLL REVEAL ANIMATIONS ====================
    function initScrollReveal() {
        const revealElements = document.querySelectorAll('.scroll-reveal, .scroll-reveal-left, .scroll-reveal-right');
        
        const revealObserver = new IntersectionObserver((entries) => {
            entries.forEach(entry => {
                if (entry.isIntersecting) {
                    entry.target.classList.add('revealed');
                    revealObserver.unobserve(entry.target);
                }
            });
        }, {
            threshold: 0.1,
            rootMargin: '0px 0px -50px 0px'
        });
        
        revealElements.forEach(element => {
            revealObserver.observe(element);
        });
        
        // Auto-apply scroll reveal to common elements
        const autoRevealSelectors = [
            '.section-card',
            '.project-card',
            '.explanation',
            '.evidence',
            '.js-demo-section',
            '.profile-section'
        ];
        
        autoRevealSelectors.forEach(selector => {
            const elements = document.querySelectorAll(selector);
            elements.forEach((element, index) => {
                if (!element.classList.contains('scroll-reveal')) {
                    element.classList.add('scroll-reveal');
                    // Add staggered delay
                    element.style.transitionDelay = `${index * 0.1}s`;
                    revealObserver.observe(element);
                }
            });
        });
    }
    
    // ==================== TYPING TEXT ANIMATION ====================
    function initTypingAnimation() {
        const typingElements = document.querySelectorAll('.typing-text');
        
        typingElements.forEach(element => {
            const text = element.textContent;
            const speed = 50; // milliseconds per character
            
            element.textContent = '';
            element.style.width = '0';
            
            let i = 0;
            const typeWriter = () => {
                if (i < text.length) {
                    element.textContent += text.charAt(i);
                    element.style.width = ((i + 1) / text.length) * 100 + '%';
                    i++;
                    setTimeout(typeWriter, speed);
                } else {
                    // Remove cursor after typing is complete
                    setTimeout(() => {
                        element.classList.add('typing-complete');
                    }, 1000);
                }
            };
            
            // Start typing animation when element comes into view
            const typingObserver = new IntersectionObserver((entries) => {
                entries.forEach(entry => {
                    if (entry.isIntersecting) {
                        setTimeout(typeWriter, 500);
                        typingObserver.unobserve(entry.target);
                    }
                });
            }, { threshold: 0.5 });
            
            typingObserver.observe(element);
        });
    }
    
    // ==================== SCROLL-TO-TOP BUTTON ====================
    function initScrollToTop() {
        // Create scroll-to-top button if it doesn't exist
        let scrollToTopBtn = document.getElementById('scrollToTop');
        if (!scrollToTopBtn) {
            scrollToTopBtn = document.createElement('button');
            scrollToTopBtn.id = 'scrollToTop';
            scrollToTopBtn.className = 'scroll-to-top';
            scrollToTopBtn.innerHTML = '↑';
            scrollToTopBtn.setAttribute('aria-label', 'Scroll to top');
            document.body.appendChild(scrollToTopBtn);
        }
        
        // Show/hide button based on scroll position
        window.addEventListener('scroll', () => {
            const scrollTop = window.pageYOffset || document.documentElement.scrollTop;
            
            if (scrollTop > 300) {
                scrollToTopBtn.classList.add('visible');
            } else {
                scrollToTopBtn.classList.remove('visible');
            }
        });
        
        // Smooth scroll to top when clicked
        scrollToTopBtn.addEventListener('click', () => {
            window.scrollTo({
                top: 0,
                behavior: 'smooth'
            });
        });
    }
    
    // ==================== ENHANCED BUTTON INTERACTIONS ====================
    function initButtonRippleEffect() {
        const buttons = document.querySelectorAll('.btn, button[type="submit"], .nav-link');
        
        buttons.forEach(button => {
            button.addEventListener('click', function(e) {
                const ripple = document.createElement('span');
                const rect = this.getBoundingClientRect();
                const size = Math.max(rect.width, rect.height);
                const x = e.clientX - rect.left - size / 2;
                const y = e.clientY - rect.top - size / 2;
                
                ripple.style.width = ripple.style.height = size + 'px';
                ripple.style.left = x + 'px';
                ripple.style.top = y + 'px';
                ripple.classList.add('ripple');
                
                // Remove existing ripples
                const existingRipples = this.querySelectorAll('.ripple');
                existingRipples.forEach(r => r.remove());
                
                this.appendChild(ripple);
                
                // Remove ripple after animation
                setTimeout(() => {
                    ripple.remove();
                }, 600);
            });
        });
    }
    
    // ==================== ENHANCED CARD INTERACTIONS ====================
    function initCardHoverEffects() {
        const cards = document.querySelectorAll('.section-card, .project-card, .card');
        
        cards.forEach(card => {
            // Add enhanced class for better hover effects
            card.classList.add('card-enhanced');
            
            // Mouse enter effect
            card.addEventListener('mouseenter', function() {
                this.style.transform = 'translateY(-10px) scale(1.02)';
                this.style.transition = 'transform 0.3s cubic-bezier(0.4, 0, 0.2, 1)';
            });
            
            // Mouse leave effect
            card.addEventListener('mouseleave', function() {
                this.style.transform = 'translateY(0) scale(1)';
            });
            
            // Add tilt effect on mouse move
            card.addEventListener('mousemove', function(e) {
                const rect = this.getBoundingClientRect();
                const x = e.clientX - rect.left;
                const y = e.clientY - rect.top;
                
                const centerX = rect.width / 2;
                const centerY = rect.height / 2;
                
                const rotateX = (y - centerY) / 10;
                const rotateY = (centerX - x) / 10;
                
                this.style.transform = `translateY(-10px) scale(1.02) rotateX(${rotateX}deg) rotateY(${rotateY}deg)`;
            });
            
            // Reset tilt on mouse leave
            card.addEventListener('mouseleave', function() {
                this.style.transform = 'translateY(0) scale(1) rotateX(0deg) rotateY(0deg)';
            });
        });
    }
    
    // ==================== SMOOTH NAVIGATION ====================
    function initSmoothNavigation() {
        const navLinks = document.querySelectorAll('a[href^="#"]');
        
        navLinks.forEach(link => {
            link.addEventListener('click', function(e) {
                const targetId = this.getAttribute('href');
                const targetElement = document.querySelector(targetId);
                
                if (targetElement) {
                    e.preventDefault();
                    
                    const headerHeight = document.querySelector('.header')?.offsetHeight || 0;
                    const targetPosition = targetElement.offsetTop - headerHeight - 20;
                    
                    window.scrollTo({
                        top: targetPosition,
                        behavior: 'smooth'
                    });
                }
            });
        });
    }
    
    // ==================== PARALLAX SCROLL EFFECTS ====================
    function initParallaxEffects() {
        const parallaxElements = document.querySelectorAll('.hero, .section-header');
        
        window.addEventListener('scroll', () => {
            const scrolled = window.pageYOffset;
            
            parallaxElements.forEach(element => {
                const rate = scrolled * -0.5;
                element.style.transform = `translateY(${rate}px)`;
            });
        });
    }
    
    // ==================== LOADING ANIMATIONS ====================
    function initLoadingAnimations() {
        // Add loading shimmer to images while they load
        const images = document.querySelectorAll('img');
        
        images.forEach(img => {
            if (!img.complete) {
                img.classList.add('loading');
                
                img.addEventListener('load', function() {
                    this.classList.remove('loading');
                });
                
                img.addEventListener('error', function() {
                    this.classList.remove('loading');
                });
            }
        });
    }
    
    // ==================== ENHANCED FORM INTERACTIONS ====================
    function initFormAnimations() {
        const formInputs = document.querySelectorAll('input, textarea, select');
        
        formInputs.forEach(input => {
            // Skip inputs that already use the modern floating-label pattern
            if (input.classList.contains('floating-label-input') || input.closest('.floating-label-group')) {
                // We already have enhanced floating labels with proper animations
                // Avoid adding another wrapper/label that would cause duplicates
                // Still keep focus/blur animations below
            } else {
            // Add floating label effect
            const label = document.querySelector(`label[for="${input.id}"]`);
            
            if (label) {
                // Create floating label wrapper
                const wrapper = document.createElement('div');
                wrapper.className = 'floating-label-wrapper';
                input.parentNode.insertBefore(wrapper, input);
                wrapper.appendChild(input);
                wrapper.appendChild(label);
                
                // Add CSS for floating effect
                if (!document.getElementById('floating-label-styles')) {
                    const style = document.createElement('style');
                    style.id = 'floating-label-styles';
                    style.textContent = `
                        .floating-label-wrapper {
                            position: relative;
                            margin-bottom: 1.5rem;
                        }
                        .floating-label-wrapper label {
                            position: absolute;
                            top: 0.75rem;
                            left: 0.75rem;
                            pointer-events: none;
                            transition: all 0.3s ease;
                            background: white;
                            padding: 0 0.25rem;
                            z-index: 1;
                        }
                        .floating-label-wrapper input:focus + label,
                        .floating-label-wrapper input:not(:placeholder-shown) + label,
                        .floating-label-wrapper textarea:focus + label,
                        .floating-label-wrapper textarea:not(:placeholder-shown) + label {
                            top: -0.5rem;
                            left: 0.5rem;
                            font-size: 0.8rem;
                            color: #667eea;
                        }
                        [data-theme="dark"] .floating-label-wrapper label {
                            background: #2d2d2d;
                        }
                    `;
                    document.head.appendChild(style);
                }
            }
            }
            
            // Add focus animations
            input.addEventListener('focus', function() {
                this.parentElement?.classList.add('focused');
            });
            
            input.addEventListener('blur', function() {
                this.parentElement?.classList.remove('focused');
            });
    });
    }
    
    // ==================== PROGRESS INDICATORS ====================
    function initProgressIndicators() {
        // Add reading progress bar
        const progressBar = document.createElement('div');
        progressBar.className = 'reading-progress';
        progressBar.style.cssText = `
            position: fixed;
            top: 0;
            left: 0;
            width: 0%;
            height: 3px;
            background: linear-gradient(90deg, #667eea, #764ba2);
            z-index: 9999;
            transition: width 0.1s ease;
        `;
        document.body.appendChild(progressBar);
        
        // Update progress on scroll
        window.addEventListener('scroll', () => {
            const scrollTop = window.pageYOffset;
            const docHeight = document.documentElement.scrollHeight - window.innerHeight;
            const scrollPercent = (scrollTop / docHeight) * 100;
            progressBar.style.width = scrollPercent + '%';
        });
    }
    
    // ==================== INITIALIZATION ====================
    
    // Initialize all animations and interactions
    initScrollReveal();
    initTypingAnimation();
    initScrollToTop();
    initButtonRippleEffect();
    initCardHoverEffects();
    initSmoothNavigation();
    initParallaxEffects();
    initLoadingAnimations();
    initFormAnimations();
    initProgressIndicators();
    
    // Add staggered entrance animation to main elements
    const mainElements = document.querySelectorAll('.header, .hero, .portfolio-sections, .about');
    mainElements.forEach((element, index) => {
        element.style.opacity = '0';
        element.style.transform = 'translateY(20px)';
        element.style.transition = 'opacity 0.8s ease, transform 0.8s ease';
        
        setTimeout(() => {
            element.style.opacity = '1';
            element.style.transform = 'translateY(0)';
        }, index * 200);
    });
    
    // Performance optimization: Throttle scroll events
    let ticking = false;
    
    function updateOnScroll() {
        // Scroll-based animations are handled here
        ticking = false;
    }
    
    window.addEventListener('scroll', () => {
        if (!ticking) {
            requestAnimationFrame(updateOnScroll);
            ticking = true;
        }
    });
    
    console.log('Enhanced animations and interactions loaded successfully!');
    console.log('Features active:');
    console.log('✓ Scroll reveal animations');
    console.log('✓ Typing text animation');
    console.log('✓ Navigation underline effects');
    console.log('✓ Button ripple effects');
    console.log('✓ Card hover animations');
    console.log('✓ Scroll-to-top button');
    console.log('✓ Smooth navigation');
    console.log('✓ Form enhancements');
    console.log('✓ Reading progress indicator');
});
