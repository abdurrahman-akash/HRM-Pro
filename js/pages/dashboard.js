// Dashboard Page Content
function renderDashboard() {
    const stats = getEmployeeStats();
    const bonusHistory = getBonusHistory();
    const recentBonuses = bonusHistory.slice(-3).reverse();
    
    app.innerHTML = `
        <!-- Welcome Section -->
        <div class="mb-6">
            <h3 class="text-3xl font-bold text-gray-900 dark:text-white mb-2">Executive Overview</h3>
            <p class="text-gray-600 dark:text-gray-400">Live system metrics, analytics, and audit logs.</p>
        </div>
        
        <!-- Top Statistics Cards -->
        <div class="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 mb-6">
            <!-- Card 1: Total Staff -->
            <div class="glass-card p-6 hover:scale-[1.02] transition-transform duration-300 group cursor-pointer">
                <div class="flex items-center justify-between mb-4">
                    <div class="p-3 bg-gradient-to-br from-blue-500 to-blue-600 rounded-xl shadow-lg group-hover:scale-110 transition-transform">
                        <svg class="w-8 h-8 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                            <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M12 4.354a4 4 0 110 5.292M15 21H3v-1a6 6 0 0112 0v1zm0 0h6v-1a6 6 0 00-9-5.197M13 7a4 4 0 11-8 0 4 4 0 018 0z" />
                        </svg>
                    </div>
                </div>
                <h4 class="text-gray-600 dark:text-gray-400 text-sm font-medium mb-1">Total Staff</h4>
                <p class="text-4xl font-bold text-gray-900 dark:text-white">${stats.total}</p>
            </div>
            
            <!-- Card 2: Payroll -->
            <div class="glass-card p-6 hover:scale-[1.02] transition-transform duration-300 group cursor-pointer">
                <div class="flex items-center justify-between mb-4">
                    <div class="p-3 bg-gradient-to-br from-green-500 to-green-600 rounded-xl shadow-lg group-hover:scale-110 transition-transform">
                        <svg class="w-8 h-8 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                            <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M12 8c-1.657 0-3 .895-3 2s1.343 2 3 2 3 .895 3 2-1.343 2-3 2m0-8c1.11 0 2.08.402 2.599 1M12 8V7m0 1v8m0 0v1m0-1c-1.11 0-2.08-.402-2.599-1M21 12a9 9 0 11-18 0 9 9 0 0118 0z" />
                        </svg>
                    </div>
                </div>
                <h4 class="text-gray-600 dark:text-gray-400 text-sm font-medium mb-1">Payroll (Mo)</h4>
                <p class="text-4xl font-bold text-gray-900 dark:text-white">$${Math.round((stats.total * stats.averageSalary) / 1000)}k</p>
            </div>
            
            <!-- Card 3: Average Rating -->
            <div class="glass-card p-6 hover:scale-[1.02] transition-transform duration-300 group cursor-pointer">
                <div class="flex items-center justify-between mb-4">
                    <div class="p-3 bg-gradient-to-br from-yellow-500 to-yellow-600 rounded-xl shadow-lg group-hover:scale-110 transition-transform">
                        <svg class="w-8 h-8 text-white" fill="currentColor" viewBox="0 0 20 20">
                            <path d="M9.049 2.927c.3-.921 1.603-.921 1.902 0l1.07 3.292a1 1 0 00.95.69h3.462c.969 0 1.371 1.24.588 1.81l-2.8 2.034a1 1 0 00-.364 1.118l1.07 3.292c.3.921-.755 1.688-1.54 1.118l-2.8-2.034a1 1 0 00-1.175 0l-2.8 2.034c-.784.57-1.838-.197-1.539-1.118l1.07-3.292a1 1 0 00-.364-1.118L2.98 8.72c-.783-.57-.38-1.81.588-1.81h3.461a1 1 0 00.951-.69l1.07-3.292z" />
                        </svg>
                    </div>
                </div>
                <h4 class="text-gray-600 dark:text-gray-400 text-sm font-medium mb-1">Avg Rating</h4>
                <p class="text-4xl font-bold text-gray-900 dark:text-white">${stats.averageRating.toFixed(1)}</p>
            </div>
        </div>
        
        <!-- Department Distribution & Audit Log -->
        <div class="grid grid-cols-1 lg:grid-cols-2 gap-6">
            <!-- Department Distribution (Donut Chart) -->
            <div class="glass-card p-6 hover:scale-[1.01] transition-transform duration-300">
                <h4 class="text-lg font-bold text-gray-900 dark:text-white mb-6">Department Distribution</h4>
                <div class="flex items-center justify-center py-8">
                    <div class="relative w-80 h-80">
                        <canvas id="departmentChart"></canvas>
                    </div>
                </div>
                <div class="grid grid-cols-2 gap-3 mt-6">
                    ${Object.entries(getDepartmentDistribution()).map(([dept, count]) => `
                        <div class="flex items-center gap-2">
                            <div class="w-3 h-3 rounded-full ${getDeptChartColor(dept)}"></div>
                            <span class="text-sm text-gray-700 dark:text-gray-300">${dept} (${count})</span>
                        </div>
                    `).join('')}
                </div>
            </div>
            
            <!-- Audit Log -->
            <div class="glass-card p-6 hover:scale-[1.01] transition-transform duration-300">
                <h4 class="text-lg font-bold text-gray-900 dark:text-white mb-4">Audit Log</h4>
                <div class="space-y-3 max-h-80 overflow-y-auto">
                    ${recentBonuses.length > 0 ? recentBonuses.map(bonus => `
                        <div class="flex items-start gap-3 p-3 rounded-lg bg-white/20 dark:bg-gray-800/20 hover:bg-white/30 dark:hover:bg-gray-800/30 transition-colors">
                            <div class="p-2 bg-green-500/20 rounded-lg">
                                <svg class="w-5 h-5 text-green-600 dark:text-green-400" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                    <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M12 8c-1.657 0-3 .895-3 2s1.343 2 3 2 3 .895 3 2-1.343 2-3 2m0-8c1.11 0 2.08.402 2.599 1M12 8V7m0 1v8m0 0v1m0-1c-1.11 0-2.08-.402-2.599-1M21 12a9 9 0 11-18 0 9 9 0 0118 0z" />
                                </svg>
                            </div>
                            <div class="flex-1">
                                <p class="text-sm font-medium text-gray-900 dark:text-white">Bonus given to ${bonus.employeeName}</p>
                                <p class="text-xs text-gray-600 dark:text-gray-400 mt-1">$${bonus.amount.toLocaleString()} - ${bonus.reason}</p>
                                <p class="text-xs text-gray-500 dark:text-gray-500 mt-1">${getTimeAgo(bonus.timestamp)}</p>
                            </div>
                        </div>
                    `).join('') : `
                        <div class="text-center py-8">
                            <svg class="w-16 h-16 text-gray-300 dark:text-gray-600 mx-auto mb-3" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M12 8v4l3 3m6-3a9 9 0 11-18 0 9 9 0 0118 0z" />
                            </svg>
                            <p class="text-gray-500 dark:text-gray-400 text-sm">No recent activity</p>
                        </div>
                    `}
                </div>
            </div>
        </div>
    `;
    
    // Initialize the Chart.js donut chart after DOM is rendered
    setTimeout(() => initDepartmentChart(), 100);
}

// Get department distribution
function getDepartmentDistribution() {
    const employees = getEmployees();
    const distribution = {};
    
    employees.forEach(emp => {
        distribution[emp.department] = (distribution[emp.department] || 0) + 1;
    });
    
    return distribution;
}

// Initialize Chart.js Donut Chart
let departmentChartInstance = null;

function initDepartmentChart() {
    const canvas = document.getElementById('departmentChart');
    if (!canvas) return;
    
    // Destroy existing chart instance if it exists
    if (departmentChartInstance) {
        departmentChartInstance.destroy();
    }
    
    const ctx = canvas.getContext('2d');
    const distribution = getDepartmentDistribution();
    const departments = Object.keys(distribution);
    const counts = Object.values(distribution);
    
    // Calculate percentages
    const total = counts.reduce((a, b) => a + b, 0);
    
    // Define gradient colors for departments
    const departmentColors = {
        'Engineering': {
            bg: 'rgba(59, 130, 246, 0.8)',      // Blue
            border: 'rgba(59, 130, 246, 1)',
            gradient: ['rgba(96, 165, 250, 0.9)', 'rgba(59, 130, 246, 0.7)']
        },
        'Sales': {
            bg: 'rgba(34, 197, 94, 0.8)',       // Green
            border: 'rgba(34, 197, 94, 1)',
            gradient: ['rgba(74, 222, 128, 0.9)', 'rgba(34, 197, 94, 0.7)']
        },
        'Marketing': {
            bg: 'rgba(168, 85, 247, 0.8)',      // Purple
            border: 'rgba(168, 85, 247, 1)',
            gradient: ['rgba(192, 132, 252, 0.9)', 'rgba(168, 85, 247, 0.7)']
        },
        'Operations': {
            bg: 'rgba(234, 179, 8, 0.8)',       // Yellow
            border: 'rgba(234, 179, 8, 1)',
            gradient: ['rgba(250, 204, 21, 0.9)', 'rgba(234, 179, 8, 0.7)']
        },
        'Finance': {
            bg: 'rgba(239, 68, 68, 0.8)',       // Red
            border: 'rgba(239, 68, 68, 1)',
            gradient: ['rgba(248, 113, 113, 0.9)', 'rgba(239, 68, 68, 0.7)']
        },
        'HR': {
            bg: 'rgba(236, 72, 153, 0.8)',      // Pink
            border: 'rgba(236, 72, 153, 1)',
            gradient: ['rgba(244, 114, 182, 0.9)', 'rgba(236, 72, 153, 0.7)']
        },
        'IT': {
            bg: 'rgba(20, 184, 166, 0.8)',      // Teal
            border: 'rgba(20, 184, 166, 1)',
            gradient: ['rgba(45, 212, 191, 0.9)', 'rgba(20, 184, 166, 0.7)']
        }
    };
    
    // Create gradients for each department
    const backgroundColors = departments.map(dept => {
        const color = departmentColors[dept] || {
            bg: 'rgba(156, 163, 175, 0.8)',
            border: 'rgba(156, 163, 175, 1)'
        };
        return color.bg;
    });
    
    const borderColors = departments.map(dept => {
        const color = departmentColors[dept] || {
            bg: 'rgba(156, 163, 175, 0.8)',
            border: 'rgba(156, 163, 175, 1)'
        };
        return color.border;
    });
    
    departmentChartInstance = new Chart(ctx, {
        type: 'doughnut',
        data: {
            labels: departments,
            datasets: [{
                data: counts,
                backgroundColor: backgroundColors,
                borderColor: borderColors,
                borderWidth: 3,
                hoverOffset: 15,
                hoverBorderWidth: 4
            }]
        },
        options: {
            responsive: true,
            maintainAspectRatio: true,
            cutout: '70%',
            plugins: {
                legend: {
                    display: false
                },
                tooltip: {
                    enabled: true,
                    backgroundColor: 'rgba(17, 24, 39, 0.95)',
                    titleColor: '#fff',
                    bodyColor: '#fff',
                    padding: 12,
                    cornerRadius: 8,
                    displayColors: true,
                    callbacks: {
                        label: function(context) {
                            const label = context.label || '';
                            const value = context.parsed || 0;
                            const percentage = ((value / total) * 100).toFixed(1);
                            return ` ${label}: ${value} (${percentage}%)`;
                        }
                    }
                }
            },
            animation: {
                animateRotate: true,
                animateScale: true,
                duration: 1500,
                easing: 'easeInOutQuart'
            }
        }
    });
}

// Get department chart color
function getDeptChartColor(dept) {
    const colors = {
        'Engineering': 'bg-blue-500',
        'Sales': 'bg-green-500',
        'Marketing': 'bg-purple-500',
        'Operations': 'bg-yellow-500',
        'Finance': 'bg-red-500',
        'HR': 'bg-pink-500'
    };
    return colors[dept] || 'bg-gray-500';
}

// Get time ago helper
function getTimeAgo(timestamp) {
    const now = new Date();
    const then = new Date(timestamp);
    const seconds = Math.floor((now - then) / 1000);
    
    if (seconds < 60) return 'Just now';
    if (seconds < 3600) return `${Math.floor(seconds / 60)} minutes ago`;
    if (seconds < 86400) return `${Math.floor(seconds / 3600)} hours ago`;
    return `${Math.floor(seconds / 86400)} days ago`;
}
