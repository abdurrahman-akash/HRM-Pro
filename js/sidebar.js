// Sidebar navigation functionality
document.addEventListener('DOMContentLoaded', function() {
    const menuToggle = document.getElementById('menuToggle');
    const closeSidebar = document.getElementById('closeSidebar');
    const sidebar = document.getElementById('sidebar');
    const overlay = document.getElementById('overlay');
    const navItems = document.querySelectorAll('.nav-item');
    
    // Toggle sidebar on mobile
    if (menuToggle) {
        menuToggle.addEventListener('click', function() {
            sidebar.classList.toggle('-translate-x-full');
            overlay.classList.toggle('hidden');
        });
    }
    
    // Close sidebar
    if (closeSidebar) {
        closeSidebar.addEventListener('click', function() {
            sidebar.classList.add('-translate-x-full');
            overlay.classList.add('hidden');
        });
    }
    
    // Close sidebar when clicking overlay
    if (overlay) {
        overlay.addEventListener('click', function() {
            sidebar.classList.add('-translate-x-full');
            overlay.classList.add('hidden');
        });
    }
    
    // Handle navigation item clicks
    navItems.forEach(item => {
        item.addEventListener('click', function(e) {
            e.preventDefault();
            
            // Remove active class from all items
            navItems.forEach(nav => {
                nav.classList.remove('bg-blue-100', 'dark:bg-gray-700', 'text-blue-600', 'dark:text-blue-400');
            });
            
            // Add active class to clicked item
            this.classList.add('bg-blue-100', 'dark:bg-gray-700', 'text-blue-600', 'dark:text-blue-400');
            
            // Get page name
            const page = this.getAttribute('data-page');
            
            // Update page title
            const pageTitle = document.getElementById('pageTitle');
            if (pageTitle) {
                pageTitle.textContent = page.charAt(0).toUpperCase() + page.slice(1);
            }
            
            // Load page content
            loadPage(page);
            
            // Close sidebar on mobile after selection
            if (window.innerWidth < 1024) {
                sidebar.classList.add('-translate-x-full');
                overlay.classList.add('hidden');
            }
        });
    });
    
    // Set initial active page
    const hash = window.location.hash.slice(1) || 'dashboard';
    const activeItem = document.querySelector(`[data-page="${hash}"]`);
    if (activeItem) {
        activeItem.click();
    }
});

// Handle hash changes
window.addEventListener('hashchange', function() {
    const hash = window.location.hash.slice(1) || 'dashboard';
    const activeItem = document.querySelector(`[data-page="${hash}"]`);
    if (activeItem) {
        activeItem.click();
    }
});
