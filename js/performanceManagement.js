// Performance Management System

// Get reviews from localStorage
function getReviews() {
    const reviews = localStorage.getItem('performanceReviews');
    return reviews ? JSON.parse(reviews) : [];
}

// Add new review
function addReview(reviewData) {
    const reviews = getReviews();
    const newReview = {
        id: reviews.length > 0 ? Math.max(...reviews.map(r => r.id)) + 1 : 1,
        ...reviewData,
        reviewDate: new Date().toISOString().split('T')[0]
    };
    reviews.push(newReview);
    localStorage.setItem('performanceReviews', JSON.stringify(reviews));
    return newReview;
}

// Get reviews by employee
function getReviewsByEmployee(employeeId) {
    const reviews = getReviews();
    return reviews.filter(r => r.employeeId === employeeId);
}

// Update employee rating after review
function updateEmployeeRating(employeeId, newRating) {
    const employees = getEmployees();
    const employee = employees.find(e => e.id === employeeId);
    if (employee) {
        employee.rating = newRating;
        localStorage.setItem('employees', JSON.stringify(employees));
    }
}

// Open Add Review Modal
function openAddReviewModal() {
    const employees = getEmployees();
    
    const modalHTML = `
        <div id="reviewModal" class="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/50 backdrop-blur-sm animate-fade-in">
            <div class="glass-card w-full max-w-2xl max-h-[90vh] overflow-y-auto animate-slide-up">
                <div class="p-6">
                    <!-- Modal Header -->
                    <div class="flex items-center justify-between mb-6">
                        <h3 class="text-2xl font-bold text-gray-900 dark:text-white">Add Review</h3>
                        <button onclick="closeReviewModal()" class="p-2 hover:bg-gray-200/50 dark:hover:bg-gray-700/50 rounded-lg transition-colors">
                            <svg class="w-6 h-6 text-gray-600 dark:text-gray-400" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M6 18L18 6M6 6l12 12" />
                            </svg>
                        </button>
                    </div>
                    
                    <!-- Review Form -->
                    <form id="reviewForm" class="space-y-4">
                        <!-- Select Employee -->
                        <div>
                            <label class="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-2">
                                Select Employee
                            </label>
                            <select 
                                id="reviewEmployeeId"
                                required
                                class="w-full px-4 py-2 rounded-lg border border-gray-300 dark:border-gray-600 bg-white/50 dark:bg-gray-800/50 text-gray-900 dark:text-white focus:outline-none focus:ring-2 focus:ring-blue-500"
                            >
                                <option value="">Choose an employee</option>
                                ${employees.map(emp => `
                                    <option value="${emp.id}">${emp.name}</option>
                                `).join('')}
                            </select>
                        </div>
                        
                        <!-- Review Notes -->
                        <div>
                            <label class="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-2">
                                Review Notes
                            </label>
                            <textarea 
                                id="reviewNotes"
                                required
                                rows="4"
                                class="w-full px-4 py-2 rounded-lg border border-gray-300 dark:border-gray-600 bg-white/50 dark:bg-gray-800/50 text-gray-900 dark:text-white focus:outline-none focus:ring-2 focus:ring-blue-500"
                                placeholder="Enter performance feedback..."
                            ></textarea>
                        </div>
                        
                        <!-- Rating -->
                        <div>
                            <label class="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-2">
                                Rating (1-5)
                            </label>
                            <div class="flex items-center gap-2">
                                <input 
                                    type="range" 
                                    id="reviewRating"
                                    min="1"
                                    max="5"
                                    value="5"
                                    class="flex-1"
                                >
                                <div class="flex items-center gap-1" id="ratingStars">
                                    ${generateStars(5)}
                                </div>
                                <span id="ratingValue" class="text-2xl font-bold text-gray-900 dark:text-white">5</span>
                            </div>
                        </div>
                        
                        <!-- Form Actions -->
                        <div class="flex items-center justify-end gap-3 pt-4">
                            <button 
                                type="button"
                                onclick="closeReviewModal()"
                                class="px-6 py-2 rounded-lg border border-gray-300 dark:border-gray-600 text-gray-700 dark:text-gray-300 hover:bg-gray-100 dark:hover:bg-gray-700 transition-colors"
                            >
                                Cancel
                            </button>
                            <button 
                                type="submit"
                                class="px-6 py-2 bg-gradient-to-r from-green-600 to-teal-600 text-white rounded-lg hover:from-green-700 hover:to-teal-700 transition-all"
                            >
                                Submit Review
                            </button>
                        </div>
                    </form>
                </div>
            </div>
        </div>
    `;
    
    document.body.insertAdjacentHTML('beforeend', modalHTML);
    
    // Update rating display
    const ratingInput = document.getElementById('reviewRating');
    ratingInput.addEventListener('input', function() {
        const value = this.value;
        document.getElementById('ratingValue').textContent = value;
        document.getElementById('ratingStars').innerHTML = generateStars(parseFloat(value));
    });
    
    // Add form submit handler
    document.getElementById('reviewForm').addEventListener('submit', handleReviewSubmit);
}

// Close Review Modal
function closeReviewModal() {
    const modal = document.getElementById('reviewModal');
    if (modal) {
        modal.remove();
    }
}

// Handle Review Form Submit
function handleReviewSubmit(e) {
    e.preventDefault();
    
    const employeeId = parseInt(document.getElementById('reviewEmployeeId').value);
    const employee = getEmployeeById(employeeId);
    const rating = parseFloat(document.getElementById('reviewRating').value);
    const notes = document.getElementById('reviewNotes').value;
    
    const statusMap = {
        5: 'Excellent',
        4: 'Very Good',
        3: 'Good',
        2: 'Needs Improvement',
        1: 'Poor'
    };
    
    const reviewData = {
        employeeId: employeeId,
        employeeName: employee.name,
        rating: rating,
        notes: notes,
        status: statusMap[Math.round(rating)] || 'Very Good'
    };
    
    addReview(reviewData);
    updateEmployeeRating(employeeId, rating);
    
    showToast('Performance review submitted successfully!', 'success');
    closeReviewModal();
    renderPerformance();
}

// View Employee Performance History
function viewPerformanceHistory(employeeId, employeeName) {
    const reviews = getReviewsByEmployee(employeeId);
    const employee = getEmployeeById(employeeId);
    
    const modalHTML = `
        <div id="historyModal" class="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/50 backdrop-blur-sm animate-fade-in">
            <div class="glass-card w-full max-w-3xl max-h-[90vh] overflow-y-auto animate-slide-up">
                <div class="p-6">
                    <!-- Modal Header -->
                    <div class="flex items-center justify-between mb-6">
                        <div>
                            <h3 class="text-2xl font-bold text-gray-900 dark:text-white">${employeeName}</h3>
                            <p class="text-sm text-gray-600 dark:text-gray-400">${employee.position} - ${employee.department}</p>
                        </div>
                        <button onclick="closeHistoryModal()" class="p-2 hover:bg-gray-200/50 dark:hover:bg-gray-700/50 rounded-lg transition-colors">
                            <svg class="w-6 h-6 text-gray-600 dark:text-gray-400" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M6 18L18 6M6 6l12 12" />
                            </svg>
                        </button>
                    </div>
                    
                    <!-- Performance History -->
                    <div class="space-y-4">
                        <h4 class="text-lg font-bold text-gray-900 dark:text-white mb-4">Performance History</h4>
                        ${reviews.length > 0 ? reviews.map(review => `
                            <div class="glass-card p-4">
                                <div class="flex items-start justify-between mb-2">
                                    <div class="flex items-center gap-2">
                                        <span class="px-3 py-1 rounded-full text-sm font-semibold ${review.status === 'Excellent' || review.status === 'Very Good' ? 'bg-green-100 dark:bg-green-900/30 text-green-600 dark:text-green-400' : 'bg-yellow-100 dark:bg-yellow-900/30 text-yellow-600 dark:text-yellow-400'}">
                                            ${review.status}
                                        </span>
                                        <div class="flex items-center gap-1">
                                            ${generateStars(review.rating)}
                                        </div>
                                    </div>
                                    <span class="text-sm text-gray-500 dark:text-gray-400">${formatDate(review.reviewDate)}</span>
                                </div>
                                <p class="text-gray-700 dark:text-gray-300">${review.notes}</p>
                            </div>
                        `).join('') : `
                            <div class="text-center py-8">
                                <p class="text-gray-500 dark:text-gray-400">No performance reviews yet</p>
                            </div>
                        `}
                    </div>
                </div>
            </div>
        </div>
    `;
    
    document.body.insertAdjacentHTML('beforeend', modalHTML);
}

// Close History Modal
function closeHistoryModal() {
    const modal = document.getElementById('historyModal');
    if (modal) {
        modal.remove();
    }
}
