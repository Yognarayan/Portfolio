// JavaScript for CSS demo page
document.addEventListener('DOMContentLoaded', function() {
    // Update breakpoint indicator
    function updateBreakpointIndicator() {
        const breakpointText = document.getElementById('breakpoint-text');
        if (!breakpointText) return;
        
        const width = window.innerWidth;
        let breakpoint = '';
        
        if (width >= 992) {
            breakpoint = 'Desktop (Large)';
        } else if (width >= 768) {
            breakpoint = 'Tablet';
        } else if (width >= 568) {
            breakpoint = 'Mobile (Large)';
        } else {
            breakpoint = 'Mobile (Small)';
        }
        
        breakpointText.textContent = breakpoint;
    }
    
    // Initial check
    updateBreakpointIndicator();
    
    // Update on resize
    window.addEventListener('resize', updateBreakpointIndicator);
    
    // Animate skill bars when they come into view
    const skillBars = document.querySelectorAll('.skill-progress');
    
    const skillObserver = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                const bar = entry.target;
                bar.classList.add('animated');
                skillObserver.unobserve(bar);
            }
        });
    }, {
        threshold: 0.5
    });
    
    skillBars.forEach(bar => {
        skillObserver.observe(bar);
    });
    
    // Smooth scrolling for navigation links
    const navLinks = document.querySelectorAll('.nav-link[href^="#"]');
    
    navLinks.forEach(link => {
        link.addEventListener('click', function(e) {
            e.preventDefault();
            const targetId = this.getAttribute('href');
            const targetSection = document.querySelector(targetId);
            
            if (targetSection) {
                targetSection.scrollIntoView({
                    behavior: 'smooth',
                    block: 'start'
                });
            }
        });
    });
    
    // Contact form submission demo
    const contactForm = document.querySelector('.contact-form');
    if (contactForm) {
        contactForm.addEventListener('submit', function(e) {
            e.preventDefault();
            
            const submitBtn = this.querySelector('.submit-btn');
            const originalText = submitBtn.textContent;
            
            submitBtn.textContent = 'Sending...';
            submitBtn.disabled = true;
            
            // Simulate form submission
            setTimeout(() => {
                alert('Message sent! (This is a CSS demo - no actual email was sent)');
                submitBtn.textContent = originalText;
                submitBtn.disabled = false;
                contactForm.reset();
            }, 1500);
        });
    }
    
    console.log('CSS Demo JavaScript loaded');
    console.log('Features demonstrated:');
    console.log('- Responsive design with breakpoint detection');
    console.log('- CSS Grid and Flexbox layouts');
    console.log('- Smooth animations and transitions');
    console.log('- Interactive form elements');
});
