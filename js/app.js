// Main App - SPA Content Management
const app = document.getElementById('app');

// Page content loader
function loadPage(page) {
    switch(page) {
        case 'dashboard':
            renderDashboard();
            break;
        case 'employees':
            renderEmployees();
            break;
        case 'performance':
            renderPerformance();
            break;
        case 'reports':
            renderReports();
            break;
        default:
            renderDashboard();
    }
}

// Initialize app
document.addEventListener('DOMContentLoaded', function() {
    // Load initial page
    const hash = window.location.hash.slice(1) || 'dashboard';
    loadPage(hash);
});
