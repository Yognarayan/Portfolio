// Shared Navbar Component
function createNavbar(activePage = '') {
    const basePath = getBasePath();
    return `
        <nav class="modern-nav">
            <div class="nav-container">
                <a href="${basePath}index.html" class="nav-brand">Yognarayan Sapkota</a>
                
                <ul class="nav-links">
                    <li><a href="${basePath}index.html" class="nav-link nav-link-large${activePage === 'home' ? ' active' : ''}">Home</a></li>
                    <li><a href="${basePath}sections/fullstack.html" class="nav-link nav-link-large${activePage === 'fullstack' ? ' active' : ''}">Full Stack</a></li>
                    <li><a href="${basePath}sections/html.html" class="nav-link nav-link-large${activePage === 'html' ? ' active' : ''}">HTML</a></li>
                    <li><a href="${basePath}sections/css.html" class="nav-link nav-link-large${activePage === 'css' ? ' active' : ''}">CSS</a></li>
                    <li><a href="${basePath}sections/bootstrap.html" class="nav-link nav-link-large${activePage === 'bootstrap' ? ' active' : ''}">Bootstrap</a></li>
                    <li><a href="${basePath}sections/javascript.html" class="nav-link nav-link-large${activePage === 'javascript' ? ' active' : ''}">JavaScript</a></li>
                </ul>
                
                <div class="nav-controls">
                    <button class="theme-toggle" aria-label="Toggle dark mode">
                        <div class="theme-toggle-slider"></div>
                    </button>
                    
                    <button class="mobile-menu-toggle" aria-label="Toggle mobile menu">
                        <span></span>
                        <span></span>
                        <span></span>
                    </button>
                </div>
            </div>
        </nav>
    `;
}

function getBasePath() {
    // Determine if we're in a section page or the main page
    const path = window.location.pathname;
    if (path.includes('/sections/')) {
        return '../';
    }
    return './';
}

// Load navbar on page load
document.addEventListener('DOMContentLoaded', function() {
    const navContainer = document.getElementById('navbar-container');
    if (navContainer) {
        const activePage = navContainer.getAttribute('data-active') || '';
        navContainer.innerHTML = createNavbar(activePage);
        
        // Initialize theme toggle functionality after navbar is loaded
        initializeThemeToggle();
    }
});

// Theme toggle functionality
function initializeThemeToggle() {
    const themeToggle = document.querySelector('.theme-toggle');
    const root = document.documentElement; // Use <html> as single source of truth

    // Apply saved theme preference early (default to light)
    const savedTheme = localStorage.getItem('theme') || 'light';
    root.setAttribute('data-theme', savedTheme);

    themeToggle?.addEventListener('click', () => {
        const currentTheme = root.getAttribute('data-theme');
        const newTheme = currentTheme === 'dark' ? 'light' : 'dark';

        root.setAttribute('data-theme', newTheme);
        localStorage.setItem('theme', newTheme);
    });
}
