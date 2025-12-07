// Performance Page Content
function renderPerformance() {
    const reviews = getReviews();
    const employees = getEmployees();
    
    app.innerHTML = `
        <div class="space-y-6">
            <!-- Header -->
            <div class="flex items-center justify-between">
                <div>
                    <h3 class="text-3xl font-bold text-gray-900 dark:text-white mb-2">Performance Reviews</h3>
                    <p class="text-gray-600 dark:text-gray-400">Track and manage employee performance</p>
                </div>
                <button 
                    onclick="openAddReviewModal()"
                    class="px-6 py-3 bg-gradient-to-r from-green-600 to-teal-600 text-white font-semibold rounded-lg hover:from-green-700 hover:to-teal-700 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-green-500 shadow-lg hover:shadow-xl transform hover:scale-105 transition-all flex items-center gap-2"
                >
                    <svg class="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                        <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M12 6v6m0 0v6m0-6h6m-6 0H6" />
                    </svg>
                    Add Review
                </button>
            </div>
            
            <!-- Reviews Grid -->
            <div class="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
                ${reviews.length > 0 ? reviews.map(review => `
                    <div class="glass-card p-6 hover:shadow-xl transition-all duration-300 cursor-pointer" onclick="viewPerformanceHistory(${review.employeeId}, '${review.employeeName}')">
                        <div class="flex items-start justify-between mb-4">
                            <div class="flex-1">
                                <h4 class="text-lg font-bold text-gray-900 dark:text-white mb-1">${review.employeeName}</h4>
                                <p class="text-sm text-gray-600 dark:text-gray-400">"${review.status}"</p>
                            </div>
                            <div class="flex items-center gap-1 bg-yellow-100 dark:bg-yellow-900/30 px-2 py-1 rounded-lg">
                                <svg class="w-5 h-5 text-yellow-500" fill="currentColor" viewBox="0 0 20 20">
                                    <path d="M9.049 2.927c.3-.921 1.603-.921 1.902 0l1.07 3.292a1 1 0 00.95.69h3.462c.969 0 1.371 1.24.588 1.81l-2.8 2.034a1 1 0 00-.364 1.118l1.07 3.292c.3.921-.755 1.688-1.54 1.118l-2.8-2.034a1 1 0 00-1.175 0l-2.8 2.034c-.784.57-1.838-.197-1.539-1.118l1.07-3.292a1 1 0 00-.364-1.118L2.98 8.72c-.783-.57-.38-1.81.588-1.81h3.461a1 1 0 00.951-.69l1.07-3.292z" />
                                </svg>
                                <span class="font-bold text-yellow-700 dark:text-yellow-400">${review.rating}</span>
                            </div>
                        </div>
                        
                        <p class="text-gray-700 dark:text-gray-300 text-sm line-clamp-2 mb-3">${review.notes}</p>
                        
                        <div class="flex items-center justify-between text-xs text-gray-500 dark:text-gray-400">
                            <span>${formatDate(review.reviewDate)}</span>
                            <span class="text-blue-600 dark:text-blue-400 font-semibold">View History →</span>
                        </div>
                    </div>
                `).join('') : `
                    <div class="col-span-full flex flex-col items-center justify-center py-16 glass-card">
                        <svg class="w-20 h-20 text-gray-300 dark:text-gray-600 mb-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                            <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M9 12h6m-6 4h6m2 5H7a2 2 0 01-2-2V5a2 2 0 012-2h5.586a1 1 0 01.707.293l5.414 5.414a1 1 0 01.293.707V19a2 2 0 01-2 2z" />
                        </svg>
                        <p class="text-xl font-semibold text-gray-600 dark:text-gray-400 mb-2">No performance reviews yet</p>
                        <p class="text-gray-500 dark:text-gray-500 mb-4">Start by adding your first performance review</p>
                        <button 
                            onclick="openAddReviewModal()"
                            class="px-6 py-2 bg-green-600 text-white rounded-lg hover:bg-green-700 transition-colors"
                        >
                            Add First Review
                        </button>
                    </div>
                `}
            </div>
        </div>
    `;
}
