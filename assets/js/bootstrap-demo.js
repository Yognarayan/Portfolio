// JavaScript for Bootstrap demo page
document.addEventListener('DOMContentLoaded', function() {
    // Form validation using Bootstrap classes
    const forms = document.querySelectorAll('#bootstrapContactForm');
    
    forms.forEach(form => {
        form.addEventListener('submit', function(event) {
            event.preventDefault();
            event.stopPropagation();
            
            if (!form.checkValidity()) {
                form.classList.add('was-validated');
                return;
            }
            
            // If form is valid, simulate submission
            const submitBtn = form.querySelector('button[type="submit"]');
            const originalText = submitBtn.textContent;
            
            // Add loading state
            submitBtn.disabled = true;
            submitBtn.innerHTML = '<span class="spinner-border spinner-border-sm me-2"></span>Sending...';
            
            // Simulate form submission
            setTimeout(() => {
                // Remove form and show success message
                form.innerHTML = `
                    <div class="alert alert-success" role="alert">
                        <h4 class="alert-heading">Message Sent Successfully!</h4>
                        <p>Thank you for your message. This is a Bootstrap demonstration - no actual email was sent.</p>
                        <hr>
                        <p class="mb-0">The form used Bootstrap validation classes and components.</p>
                    </div>
                    <button type="button" class="btn btn-outline-primary" onclick="location.reload()">
                        Send Another Message
                    </button>
                `;
            }, 2000);
        });
    });
    
    // Animate progress bars when they come into view
    const progressBars = document.querySelectorAll('.progress-bar');
    
    const progressObserver = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                const bar = entry.target;
                const width = bar.style.width;
                bar.style.width = '0%';
                
                setTimeout(() => {
                    bar.style.width = width;
                }, 100);
                
                progressObserver.unobserve(bar);
            }
        });
    }, {
        threshold: 0.5
    });
    
    progressBars.forEach(bar => {
        progressObserver.observe(bar);
    });
    
    // Smooth scrolling for anchor links
    const anchorLinks = document.querySelectorAll('a[href^="#"]');
    
    anchorLinks.forEach(link => {
        link.addEventListener('click', function(e) {
            const targetId = this.getAttribute('href');
            const targetElement = document.querySelector(targetId);
            
            if (targetElement) {
                e.preventDefault();
                targetElement.scrollIntoView({
                    behavior: 'smooth',
                    block: 'start'
                });
            }
        });
    });
    
    // Enhanced card hover effects
    const cards = document.querySelectorAll('.card');
    
    cards.forEach(card => {
        card.addEventListener('mouseenter', function() {
            this.classList.add('shadow-lg');
        });
        
        card.addEventListener('mouseleave', function() {
            this.classList.remove('shadow-lg');
        });
    });
    
    // Modal event listeners
    const aboutModal = document.getElementById('aboutModal');
    if (aboutModal) {
        aboutModal.addEventListener('shown.bs.modal', function() {
            console.log('Bootstrap modal opened');
        });
        
        aboutModal.addEventListener('hidden.bs.modal', function() {
            console.log('Bootstrap modal closed');
        });
    }
    
    // Demo alert for project buttons
    const projectButtons = document.querySelectorAll('.card-footer .btn-primary, .card-footer .btn-success, .card-footer .btn-warning');
    
    projectButtons.forEach(button => {
        button.addEventListener('click', function(e) {
            e.preventDefault();
            
            // Create and show Bootstrap toast
            const toastHtml = `
                <div class="toast align-items-center text-white bg-primary border-0" role="alert" style="position: fixed; top: 20px; right: 20px; z-index: 1055;">
                    <div class="d-flex">
                        <div class="toast-body">
                            Project link clicked! This is a Bootstrap demonstration.
                        </div>
                        <button type="button" class="btn-close btn-close-white me-2 m-auto" data-bs-dismiss="toast"></button>
                    </div>
                </div>
            `;
            
            document.body.insertAdjacentHTML('beforeend', toastHtml);
            const toast = document.querySelector('.toast:last-child');
            const bsToast = new bootstrap.Toast(toast);
            bsToast.show();
            
            // Remove toast element after it's hidden
            toast.addEventListener('hidden.bs.toast', function() {
                this.remove();
            });
        });
    });
    
    console.log('Bootstrap Demo JavaScript loaded');
    console.log('Features demonstrated:');
    console.log('- Bootstrap form validation');
    console.log('- Modal components');
    console.log('- Toast notifications');
    console.log('- Responsive grid system');
    console.log('- Card components with hover effects');
});

// Utility function to demonstrate Bootstrap tooltips
function initializeTooltips() {
    const tooltipTriggerList = [].slice.call(document.querySelectorAll('[data-bs-toggle="tooltip"]'));
    const tooltipList = tooltipTriggerList.map(function(tooltipTriggerEl) {
        return new bootstrap.Tooltip(tooltipTriggerEl);
    });
}

// Initialize tooltips when DOM is ready
document.addEventListener('DOMContentLoaded', initializeTooltips);
