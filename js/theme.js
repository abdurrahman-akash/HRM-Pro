// Theme Management System
const THEMES = {
    LIGHT: 'light',
    DARK: 'dark',
    SYSTEM: 'system'
};

// Initialize theme
function initTheme() {
    const savedTheme = localStorage.getItem('theme') || THEMES.SYSTEM;
    applyTheme(savedTheme);
}

// Apply theme
function applyTheme(theme) {
    const html = document.documentElement;
    
    if (theme === THEMES.SYSTEM) {
        const systemTheme = window.matchMedia('(prefers-color-scheme: dark)').matches ? THEMES.DARK : THEMES.LIGHT;
        html.classList.toggle('dark', systemTheme === THEMES.DARK);
    } else {
        html.classList.toggle('dark', theme === THEMES.DARK);
    }
    
    updateThemeIcon(theme);
    localStorage.setItem('theme', theme);
}

// Update theme icon
function updateThemeIcon(theme) {
    const themeIcon = document.getElementById('themeIcon');
    if (!themeIcon) return;
    
    const icons = {
        light: '<path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M12 3v1m0 16v1m9-9h-1M4 12H3m15.364 6.364l-.707-.707M6.343 6.343l-.707-.707m12.728 0l-.707.707M6.343 17.657l-.707.707M16 12a4 4 0 11-8 0 4 4 0 018 0z" />',
        dark: '<path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M20.354 15.354A9 9 0 018.646 3.646 9.003 9.003 0 0012 21a9.003 9.003 0 008.354-5.646z" />',
        system: '<path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M9.75 17L9 20l-1 1h8l-1-1-.75-3M3 13h18M5 17h14a2 2 0 002-2V5a2 2 0 00-2-2H5a2 2 0 00-2 2v10a2 2 0 002 2z" />'
    };
    
    themeIcon.innerHTML = icons[theme];
}

// Cycle through themes
function cycleTheme() {
    const currentTheme = localStorage.getItem('theme') || THEMES.SYSTEM;
    const themeOrder = [THEMES.LIGHT, THEMES.DARK, THEMES.SYSTEM];
    const currentIndex = themeOrder.indexOf(currentTheme);
    const nextTheme = themeOrder[(currentIndex + 1) % themeOrder.length];
    
    applyTheme(nextTheme);
    
    // Show toast notification
    const themeNames = {
        light: 'Light Mode',
        dark: 'Dark Mode',
        system: 'System Mode'
    };
    
    if (typeof showToast === 'function') {
        showToast(`Theme changed to ${themeNames[nextTheme]}`, 'success');
    }
}

// Listen for system theme changes
window.matchMedia('(prefers-color-scheme: dark)').addEventListener('change', (e) => {
    const savedTheme = localStorage.getItem('theme');
    if (savedTheme === THEMES.SYSTEM) {
        applyTheme(THEMES.SYSTEM);
    }
});

// Initialize on page load
document.addEventListener('DOMContentLoaded', function() {
    initTheme();
    
    // Add theme toggle event listener
    const themeToggle = document.getElementById('themeToggle');
    if (themeToggle) {
        themeToggle.addEventListener('click', cycleTheme);
    }
});

// Toast notification function for theme
function showToast(message, type = 'success') {
    const toast = document.getElementById('toast');
    const toastMessage = document.getElementById('toastMessage');
    
    if (toast && toastMessage) {
        toastMessage.textContent = message;
        toast.classList.remove('hidden');
        
        setTimeout(() => {
            toast.classList.add('hidden');
        }, 2000);
    }
}
