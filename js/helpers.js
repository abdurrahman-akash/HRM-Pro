// Helper Functions

// Department Badge
function getDepartmentBadge(department) {
    const colors = {
        'Engineering': 'bg-blue-100 dark:bg-blue-900/30 text-blue-600 dark:text-blue-400',
        'Sales': 'bg-green-100 dark:bg-green-900/30 text-green-600 dark:text-green-400',
        'Marketing': 'bg-purple-100 dark:bg-purple-900/30 text-purple-600 dark:text-purple-400',
        'Operations': 'bg-yellow-100 dark:bg-yellow-900/30 text-yellow-600 dark:text-yellow-400',
        'Finance': 'bg-red-100 dark:bg-red-900/30 text-red-600 dark:text-red-400',
        'HR': 'bg-pink-100 dark:bg-pink-900/30 text-pink-600 dark:text-pink-400'
    };
    const colorClass = colors[department] || 'bg-gray-100 dark:bg-gray-700 text-gray-600 dark:text-gray-400';
    return `<span class="inline-block mt-1 px-2 py-0.5 text-xs font-semibold rounded-full ${colorClass}">${department}</span>`;
}

// Department Initials
function getDepartmentInitials(department) {
    const initials = {
        'Engineering': 'IT',
        'Sales': 'SL',
        'Marketing': 'MK',
        'Operations': 'OP',
        'Finance': 'FN',
        'HR': 'HR'
    };
    return initials[department] || 'XX';
}

// Department Color
function getDepartmentColor(department) {
    const colors = {
        'Engineering': 'from-blue-500 to-blue-600',
        'Sales': 'from-green-500 to-green-600',
        'Marketing': 'from-purple-500 to-purple-600',
        'Operations': 'from-yellow-500 to-yellow-600',
        'Finance': 'from-red-500 to-red-600',
        'HR': 'from-pink-500 to-pink-600'
    };
    return colors[department] || 'from-gray-500 to-gray-600';
}

// Format Date
function formatDate(dateString) {
    const options = { year: 'numeric', month: 'short', day: 'numeric' };
    return new Date(dateString).toLocaleDateString('en-US', options);
}

// Generate Stars
function generateStars(rating) {
    const fullStars = Math.floor(rating);
    const hasHalfStar = rating % 1 >= 0.5;
    let stars = '';
    
    for (let i = 0; i < fullStars; i++) {
        stars += '<svg class="w-4 h-4 text-yellow-400 fill-current" viewBox="0 0 20 20"><path d="M10 15l-5.878 3.09 1.123-6.545L.489 6.91l6.572-.955L10 0l2.939 5.955 6.572.955-4.756 4.635 1.123 6.545z"/></svg>';
    }
    
    if (hasHalfStar) {
        stars += '<svg class="w-4 h-4 text-yellow-400" fill="currentColor" viewBox="0 0 20 20"><path d="M10 15l-5.878 3.09 1.123-6.545L.489 6.91l6.572-.955L10 0v15z"/></svg>';
    }
    
    const emptyStars = 5 - fullStars - (hasHalfStar ? 1 : 0);
    for (let i = 0; i < emptyStars; i++) {
        stars += '<svg class="w-4 h-4 text-gray-300 dark:text-gray-600" fill="currentColor" viewBox="0 0 20 20"><path d="M10 15l-5.878 3.09 1.123-6.545L.489 6.91l6.572-.955L10 0l2.939 5.955 6.572.955-4.756 4.635 1.123 6.545z"/></svg>';
    }
    
    return stars;
}

// Toast Notification
function showToast(message, type = 'success') {
    const toast = document.getElementById('toast');
    const toastMessage = document.getElementById('toastMessage');
    
    const colors = {
        success: 'bg-green-500',
        error: 'bg-red-500',
        info: 'bg-blue-500'
    };
    
    toastMessage.textContent = message;
    toast.classList.remove('hidden');
    toast.classList.add(colors[type] || colors.success);
    
    setTimeout(() => {
        toast.classList.add('hidden');
        toast.classList.remove(colors[type] || colors.success);
    }, 3000);
}
