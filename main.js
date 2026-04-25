// Navigation functionality
document.addEventListener('DOMContentLoaded', function() {
    const navItems = document.querySelectorAll('.nav-item');
    const sections = document.querySelectorAll('h1, h2, h3, h4, h5, h6');
    const navToggle = document.querySelector('.nav-toggle');
    const navPanel = document.querySelector('.nav-panel');
    
    // Smooth scrolling for navigation links (only internal links)
    navItems.forEach(item => {
        item.addEventListener('click', function(e) {
            const href = this.getAttribute('href');
            
            // Only prevent default for internal links that start with #
            if (href && href.startsWith('#')) {
                e.preventDefault();
                const targetId = href.substring(1);
                const target = document.getElementById(targetId);
                if (target) {
                    target.scrollIntoView({ behavior: 'smooth', block: 'start' });
                    // Close mobile nav
                    if (window.innerWidth <= 768) {
                        navPanel.classList.add('collapsed');
                    }
                }
            }
            // Let external links (inter-doc navigation) work normally
        });
    });
    
    // Mobile/Desktop navigation toggle
    if (navToggle && navPanel) {
        navToggle.addEventListener('click', function(e) {
            e.stopPropagation();
            navPanel.classList.toggle('collapsed');
            
            // Adjust body padding on desktop when nav is toggled
            if (window.innerWidth > 768) {
                if (navPanel.classList.contains('collapsed')) {
                    document.body.style.paddingLeft = '20px';
                } else {
                    document.body.style.paddingLeft = '280px';
                }
            }
        });
        
        // Close nav when clicking outside (on mobile)
        document.addEventListener('click', function(e) {
            if (window.innerWidth <= 768) {
                if (!navPanel.contains(e.target) && !navToggle.contains(e.target)) {
                    navPanel.classList.add('collapsed');
                }
            }
        });
    }
    
    // Highlight current section in navigation
    function updateActiveNav() {
        let current = '';
        sections.forEach(section => {
            const sectionTop = section.offsetTop;
            const sectionHeight = section.clientHeight;
            if (window.pageYOffset >= sectionTop - 100) {
                current = section.getAttribute('id');
            }
        });
        
        navItems.forEach(item => {
            item.classList.remove('active');
            if (current && item.getAttribute('href') === '#' + current) {
                item.classList.add('active');
            }
        });
    }
    
    // Update on scroll
    window.addEventListener('scroll', updateActiveNav);
    updateActiveNav(); // Initial call
});