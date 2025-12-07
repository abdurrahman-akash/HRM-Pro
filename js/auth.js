// Check if user is logged in
document.addEventListener('DOMContentLoaded', function() {
    const isLoggedIn = localStorage.getItem('loggedIn');
    const currentPage = window.location.pathname;
    
    // If not logged in and not on login page, redirect to login
    if (!isLoggedIn && !currentPage.includes('login.html')) {
        window.location.href = 'login.html';
    }
    
    // If logged in and on login page, redirect to dashboard
    if (isLoggedIn && currentPage.includes('login.html')) {
        window.location.href = 'index.html';
    }
});

// Logout functionality
if (document.getElementById('logoutBtn')) {
    document.getElementById('logoutBtn').addEventListener('click', function() {
        localStorage.removeItem('loggedIn');
        localStorage.removeItem('username');
        window.location.href = 'login.html';
    });
}
