// Bonus Management System

// Get bonus history from localStorage
function getBonusHistory() {
    const history = localStorage.getItem('bonusHistory');
    return history ? JSON.parse(history) : [];
}

// Add bonus record
function addBonusRecord(bonusData) {
    const history = getBonusHistory();
    const newRecord = {
        id: history.length > 0 ? Math.max(...history.map(b => b.id)) + 1 : 1,
        ...bonusData,
        date: new Date().toISOString().split('T')[0],
        timestamp: new Date().toISOString()
    };
    history.push(newRecord);
    localStorage.setItem('bonusHistory', JSON.stringify(history));
    return newRecord;
}

// Open Bonus Modal (Enhanced)
function openBonusModal(employeeId, employeeName) {
    const employee = getEmployeeById(employeeId);
    
    const modalHTML = `
        <div id="bonusModal" class="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/50 backdrop-blur-sm animate-fade-in">
            <div class="glass-card w-full max-w-md animate-slide-up">
                <div class="p-6">
                    <!-- Modal Header -->
                    <div class="flex items-center justify-between mb-6">
                        <div>
                            <h3 class="text-2xl font-bold text-gray-900 dark:text-white">Send Bonus</h3>
                            <p class="text-sm text-gray-600 dark:text-gray-400 mt-1">${employeeName}</p>
                        </div>
                        <button onclick="closeBonusModal()" class="p-2 hover:bg-gray-200/50 dark:hover:bg-gray-700/50 rounded-lg transition-colors">
                            <svg class="w-6 h-6 text-gray-600 dark:text-gray-400" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M6 18L18 6M6 6l12 12" />
                            </svg>
                        </button>
                    </div>
                    
                    <!-- Bonus Form -->
                    <form id="bonusForm" class="space-y-4">
                        <input type="hidden" id="bonusEmployeeId" value="${employeeId}">
                        <input type="hidden" id="bonusEmployeeName" value="${employeeName}">
                        
                        <!-- Bonus Amount -->
                        <div>
                            <label class="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-2">
                                Bonus Amount ($)
                            </label>
                            <input 
                                type="number" 
                                id="bonusAmount"
                                required
                                min="100"
                                step="100"
                                value="1000"
                                class="w-full px-4 py-2 rounded-lg border border-gray-300 dark:border-gray-600 bg-white/50 dark:bg-gray-800/50 text-gray-900 dark:text-white focus:outline-none focus:ring-2 focus:ring-cyan-500 text-2xl font-bold text-center"
                            >
                        </div>
                        
                        <!-- Quick Amount Buttons -->
                        <div class="grid grid-cols-4 gap-2">
                            <button type="button" onclick="setBonusAmount(500)" class="px-3 py-2 bg-gray-200 dark:bg-gray-700 text-gray-900 dark:text-white rounded-lg hover:bg-gray-300 dark:hover:bg-gray-600 transition-colors text-sm font-semibold">
                                $500
                            </button>
                            <button type="button" onclick="setBonusAmount(1000)" class="px-3 py-2 bg-gray-200 dark:bg-gray-700 text-gray-900 dark:text-white rounded-lg hover:bg-gray-300 dark:hover:bg-gray-600 transition-colors text-sm font-semibold">
                                $1K
                            </button>
                            <button type="button" onclick="setBonusAmount(2000)" class="px-3 py-2 bg-gray-200 dark:bg-gray-700 text-gray-900 dark:text-white rounded-lg hover:bg-gray-300 dark:hover:bg-gray-600 transition-colors text-sm font-semibold">
                                $2K
                            </button>
                            <button type="button" onclick="setBonusAmount(5000)" class="px-3 py-2 bg-gray-200 dark:bg-gray-700 text-gray-900 dark:text-white rounded-lg hover:bg-gray-300 dark:hover:bg-gray-600 transition-colors text-sm font-semibold">
                                $5K
                            </button>
                        </div>
                        
                        <!-- Reason -->
                        <div>
                            <label class="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-2">
                                Reason
                            </label>
                            <select 
                                id="bonusReason"
                                required
                                class="w-full px-4 py-2 rounded-lg border border-gray-300 dark:border-gray-600 bg-white/50 dark:bg-gray-800/50 text-gray-900 dark:text-white focus:outline-none focus:ring-2 focus:ring-cyan-500"
                            >
                                <option value="">Select reason</option>
                                <option value="Outstanding Performance">Outstanding Performance</option>
                                <option value="Project Completion">Project Completion</option>
                                <option value="Quarterly Bonus">Quarterly Bonus</option>
                                <option value="Annual Bonus">Annual Bonus</option>
                                <option value="Special Recognition">Special Recognition</option>
                                <option value="Holiday Bonus">Holiday Bonus</option>
                            </select>
                        </div>
                        
                        <!-- Notes -->
                        <div>
                            <label class="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-2">
                                Notes (Optional)
                            </label>
                            <textarea 
                                id="bonusNotes"
                                rows="3"
                                class="w-full px-4 py-2 rounded-lg border border-gray-300 dark:border-gray-600 bg-white/50 dark:bg-gray-800/50 text-gray-900 dark:text-white focus:outline-none focus:ring-2 focus:ring-cyan-500"
                                placeholder="Additional notes..."
                            ></textarea>
                        </div>
                        
                        <!-- Form Actions -->
                        <div class="flex items-center gap-3 pt-4">
                            <button 
                                type="button"
                                onclick="closeBonusModal()"
                                class="flex-1 px-6 py-2 rounded-lg border border-gray-300 dark:border-gray-600 text-gray-700 dark:text-gray-300 hover:bg-gray-100 dark:hover:bg-gray-700 transition-colors"
                            >
                                Cancel
                            </button>
                            <button 
                                type="submit"
                                class="flex-1 px-6 py-2 bg-gradient-to-r from-cyan-600 to-blue-600 text-white rounded-lg hover:from-cyan-700 hover:to-blue-700 transition-all font-semibold flex items-center justify-center gap-2"
                            >
                                <svg class="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                    <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M12 8c-1.657 0-3 .895-3 2s1.343 2 3 2 3 .895 3 2-1.343 2-3 2m0-8c1.11 0 2.08.402 2.599 1M12 8V7m0 1v8m0 0v1m0-1c-1.11 0-2.08-.402-2.599-1M21 12a9 9 0 11-18 0 9 9 0 0118 0z" />
                                </svg>
                                Send Bonus
                            </button>
                        </div>
                    </form>
                </div>
            </div>
        </div>
    `;
    
    document.body.insertAdjacentHTML('beforeend', modalHTML);
    
    // Add form submit handler
    document.getElementById('bonusForm').addEventListener('submit', handleBonusSubmit);
}

// Set bonus amount helper
function setBonusAmount(amount) {
    document.getElementById('bonusAmount').value = amount;
}

// Close Bonus Modal
function closeBonusModal() {
    const modal = document.getElementById('bonusModal');
    if (modal) {
        modal.remove();
    }
}

// Handle Bonus Form Submit
function handleBonusSubmit(e) {
    e.preventDefault();
    
    const employeeId = parseInt(document.getElementById('bonusEmployeeId').value);
    const employeeName = document.getElementById('bonusEmployeeName').value;
    const amount = parseFloat(document.getElementById('bonusAmount').value);
    const reason = document.getElementById('bonusReason').value;
    const notes = document.getElementById('bonusNotes').value;
    
    const bonusData = {
        employeeId: employeeId,
        employeeName: employeeName,
        amount: amount,
        reason: reason,
        notes: notes
    };
    
    addBonusRecord(bonusData);
    
    // Show success toast with bonus amount
    showBonusToast(employeeName, amount);
    
    closeBonusModal();
    
    // Refresh dashboard if we're on the dashboard page
    if (typeof renderDashboard === 'function' && window.location.hash === '#dashboard') {
        renderDashboard();
    }
}

// Enhanced toast for bonus notifications
function showBonusToast(employeeName, amount) {
    const toastHTML = `
        <div id="bonusToast" class="fixed top-20 right-4 z-50 animate-slide-up">
            <div class="glass-card px-6 py-4 rounded-lg shadow-2xl flex items-center gap-3 min-w-[300px]">
                <div class="p-2 bg-gradient-to-r from-cyan-500 to-blue-600 rounded-lg">
                    <svg class="w-6 h-6 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                        <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M9 12l2 2 4-4m6 2a9 9 0 11-18 0 9 9 0 0118 0z" />
                    </svg>
                </div>
                <div class="flex-1">
                    <p class="font-bold text-gray-900 dark:text-white">$${amount.toLocaleString()} Bonus sent to ${employeeName}</p>
                    <p class="text-sm text-gray-600 dark:text-gray-400">Transaction completed successfully</p>
                </div>
            </div>
        </div>
    `;
    
    // Remove existing toast
    const existingToast = document.getElementById('bonusToast');
    if (existingToast) {
        existingToast.remove();
    }
    
    document.body.insertAdjacentHTML('beforeend', toastHTML);
    
    setTimeout(() => {
        const toast = document.getElementById('bonusToast');
        if (toast) {
            toast.remove();
        }
    }, 4000);
}
