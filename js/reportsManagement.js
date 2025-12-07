// Reports Management System

// Export employees to CSV
function exportToCSV() {
    const employees = getEmployees();
    
    if (employees.length === 0) {
        showToast('No data to export', 'error');
        return;
    }
    
    // CSV header
    let csv = 'NAME,DEPARTMENT,POSITION,SALARY,STATUS,RATING,JOINED DATE\n';
    
    // CSV rows
    employees.forEach(emp => {
        const status = emp.rating >= 4 ? 'Reviewed' : 'Pending';
        csv += `"${emp.name}","${emp.department}","${emp.position}","$${emp.salary}","${status}",${emp.rating},"${emp.joinDate}"\n`;
    });
    
    // Create blob and download
    const blob = new Blob([csv], { type: 'text/csv;charset=utf-8;' });
    const link = document.createElement('a');
    const url = URL.createObjectURL(blob);
    
    link.setAttribute('href', url);
    link.setAttribute('download', `employee_report_${new Date().toISOString().split('T')[0]}.csv`);
    link.style.visibility = 'hidden';
    
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);
    
    showToast('Report exported successfully!', 'success');
}

// View detailed report data
function viewReportData() {
    const employees = getEmployees();
    const stats = getEmployeeStats();
    
    const modalHTML = `
        <div id="reportModal" class="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/50 backdrop-blur-sm animate-fade-in">
            <div class="glass-card w-full max-w-6xl max-h-[90vh] overflow-y-auto animate-slide-up">
                <div class="p-6">
                    <!-- Modal Header -->
                    <div class="flex items-center justify-between mb-6">
                        <div>
                            <h3 class="text-2xl font-bold text-gray-900 dark:text-white">Detailed Report Data</h3>
                            <p class="text-sm text-gray-600 dark:text-gray-400">Comprehensive employee analytics</p>
                        </div>
                        <button onclick="closeReportModal()" class="p-2 hover:bg-gray-200/50 dark:hover:bg-gray-700/50 rounded-lg transition-colors">
                            <svg class="w-6 h-6 text-gray-600 dark:text-gray-400" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M6 18L18 6M6 6l12 12" />
                            </svg>
                        </button>
                    </div>
                    
                    <!-- Statistics Summary -->
                    <div class="grid grid-cols-1 md:grid-cols-4 gap-4 mb-6">
                        <div class="glass-card p-4">
                            <p class="text-sm text-gray-600 dark:text-gray-400 mb-1">Total Employees</p>
                            <p class="text-3xl font-bold text-gray-900 dark:text-white">${stats.total}</p>
                        </div>
                        <div class="glass-card p-4">
                            <p class="text-sm text-gray-600 dark:text-gray-400 mb-1">Departments</p>
                            <p class="text-3xl font-bold text-gray-900 dark:text-white">${stats.departments}</p>
                        </div>
                        <div class="glass-card p-4">
                            <p class="text-sm text-gray-600 dark:text-gray-400 mb-1">Avg. Salary</p>
                            <p class="text-3xl font-bold text-gray-900 dark:text-white">$${Math.round(stats.averageSalary / 1000)}k</p>
                        </div>
                        <div class="glass-card p-4">
                            <p class="text-sm text-gray-600 dark:text-gray-400 mb-1">Avg. Rating</p>
                            <p class="text-3xl font-bold text-gray-900 dark:text-white">${stats.averageRating.toFixed(1)}</p>
                        </div>
                    </div>
                    
                    <!-- Employee Table -->
                    <div class="overflow-x-auto">
                        <table class="w-full">
                            <thead>
                                <tr class="border-b border-gray-300 dark:border-gray-700">
                                    <th class="text-left py-3 px-4 text-sm font-semibold text-gray-700 dark:text-gray-300">NAME</th>
                                    <th class="text-left py-3 px-4 text-sm font-semibold text-gray-700 dark:text-gray-300">DEPARTMENT</th>
                                    <th class="text-left py-3 px-4 text-sm font-semibold text-gray-700 dark:text-gray-300">POSITION</th>
                                    <th class="text-left py-3 px-4 text-sm font-semibold text-gray-700 dark:text-gray-300">SALARY</th>
                                    <th class="text-left py-3 px-4 text-sm font-semibold text-gray-700 dark:text-gray-300">RATING</th>
                                    <th class="text-left py-3 px-4 text-sm font-semibold text-gray-700 dark:text-gray-300">STATUS</th>
                                </tr>
                            </thead>
                            <tbody>
                                ${employees.map(emp => `
                                    <tr class="border-b border-gray-200 dark:border-gray-800 hover:bg-gray-100/50 dark:hover:bg-gray-700/30 transition-colors">
                                        <td class="py-3 px-4 text-gray-900 dark:text-white font-medium">${emp.name}</td>
                                        <td class="py-3 px-4">
                                            <span class="px-2 py-1 rounded text-xs font-semibold ${getDepartmentBadge(emp.department)}">
                                                ${emp.department}
                                            </span>
                                        </td>
                                        <td class="py-3 px-4 text-gray-700 dark:text-gray-300">${emp.position}</td>
                                        <td class="py-3 px-4 text-gray-900 dark:text-white font-semibold">$${emp.salary.toLocaleString()}</td>
                                        <td class="py-3 px-4">
                                            <div class="flex items-center gap-1">
                                                ${generateStars(emp.rating)}
                                                <span class="text-sm font-semibold text-gray-700 dark:text-gray-300 ml-1">${emp.rating.toFixed(1)}</span>
                                            </div>
                                        </td>
                                        <td class="py-3 px-4">
                                            <span class="px-2 py-1 rounded-full text-xs font-semibold ${emp.rating >= 4 ? 'bg-green-100 dark:bg-green-900/30 text-green-600 dark:text-green-400' : 'bg-yellow-100 dark:bg-yellow-900/30 text-yellow-600 dark:text-yellow-400'}">
                                                ${emp.rating >= 4 ? 'Reviewed' : 'Pending'}
                                            </span>
                                        </td>
                                    </tr>
                                `).join('')}
                            </tbody>
                        </table>
                    </div>
                    
                    <!-- Actions -->
                    <div class="flex items-center justify-end gap-3 mt-6 pt-6 border-t border-gray-300 dark:border-gray-700">
                        <button 
                            onclick="exportToCSV()"
                            class="px-6 py-2 bg-gradient-to-r from-orange-600 to-red-600 text-white rounded-lg hover:from-orange-700 hover:to-red-700 transition-all flex items-center gap-2"
                        >
                            <svg class="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M12 10v6m0 0l-3-3m3 3l3-3m2 8H7a2 2 0 01-2-2V5a2 2 0 012-2h5.586a1 1 0 01.707.293l5.414 5.414a1 1 0 01.293.707V19a2 2 0 01-2 2z" />
                            </svg>
                            Export CSV
                        </button>
                        <button 
                            onclick="closeReportModal()"
                            class="px-6 py-2 rounded-lg border border-gray-300 dark:border-gray-600 text-gray-700 dark:text-gray-300 hover:bg-gray-100 dark:hover:bg-gray-700 transition-colors"
                        >
                            Close
                        </button>
                    </div>
                </div>
            </div>
        </div>
    `;
    
    document.body.insertAdjacentHTML('beforeend', modalHTML);
}

// Close Report Modal
function closeReportModal() {
    const modal = document.getElementById('reportModal');
    if (modal) {
        modal.remove();
    }
}
