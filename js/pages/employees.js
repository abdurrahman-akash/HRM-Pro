// Employees Page Content
function renderEmployees() {
    const stats = getEmployeeStats();
    const departments = ['All', ...getDepartments()];
    
    app.innerHTML = `
        <!-- Employee Statistics -->
        <div class="grid grid-cols-1 sm:grid-cols-2 xl:grid-cols-4 gap-4 mb-6 animate-fade-in">
            <div class="glass-card p-6 hover:scale-[1.02] hover:shadow-xl transition-all duration-300 cursor-pointer">
                <div class="flex items-center justify-between mb-4">
                    <div class="p-3 bg-gradient-to-br from-blue-500 to-blue-600 rounded-xl shadow-lg">
                        <svg class="w-8 h-8 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                            <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M12 4.354a4 4 0 110 5.292M15 21H3v-1a6 6 0 0112 0v1zm0 0h6v-1a6 6 0 00-9-5.197M13 7a4 4 0 11-8 0 4 4 0 018 0z" />
                        </svg>
                    </div>
                    <span class="px-2.5 py-1 bg-green-100 dark:bg-green-900/30 text-green-600 dark:text-green-400 text-xs font-bold rounded-full">
                        Active
                    </span>
                </div>
                <p class="text-sm text-gray-600 dark:text-gray-400 font-medium mb-2">Total Employees</p>
                <p class="text-4xl font-bold text-gray-900 dark:text-white">${stats.total}</p>
            </div>
            
            <div class="glass-card p-6 hover:scale-[1.02] hover:shadow-xl transition-all duration-300 cursor-pointer">
                <div class="flex items-center justify-between mb-4">
                    <div class="p-3 bg-gradient-to-br from-purple-500 to-purple-600 rounded-xl shadow-lg">
                        <svg class="w-8 h-8 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                            <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M19 21V5a2 2 0 00-2-2H7a2 2 0 00-2 2v16m14 0h2m-2 0h-5m-9 0H3m2 0h5M9 7h1m-1 4h1m4-4h1m-1 4h1m-5 10v-5a1 1 0 011-1h2a1 1 0 011 1v5m-4 0h4" />
                        </svg>
                    </div>
                    <span class="px-2.5 py-1 bg-purple-100 dark:bg-purple-900/30 text-purple-600 dark:text-purple-400 text-xs font-bold rounded-full">
                        ${stats.departments}
                    </span>
                </div>
                <p class="text-sm text-gray-600 dark:text-gray-400 font-medium mb-2">Departments</p>
                <p class="text-4xl font-bold text-gray-900 dark:text-white">${stats.departments}</p>
            </div>
            
            <div class="glass-card p-6 hover:scale-[1.02] hover:shadow-xl transition-all duration-300 cursor-pointer">
                <div class="flex items-center justify-between mb-4">
                    <div class="p-3 bg-gradient-to-br from-green-500 to-green-600 rounded-xl shadow-lg">
                        <svg class="w-8 h-8 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                            <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M12 8c-1.657 0-3 .895-3 2s1.343 2 3 2 3 .895 3 2-1.343 2-3 2m0-8c1.11 0 2.08.402 2.599 1M12 8V7m0 1v8m0 0v1m0-1c-1.11 0-2.08-.402-2.599-1M21 12a9 9 0 11-18 0 9 9 0 0118 0z" />
                        </svg>
                    </div>
                    <span class="px-2.5 py-1 bg-green-100 dark:bg-green-900/30 text-green-600 dark:text-green-400 text-xs font-bold rounded-full">
                        Yearly
                    </span>
                </div>
                <p class="text-sm text-gray-600 dark:text-gray-400 font-medium mb-2">Avg. Salary</p>
                <p class="text-4xl font-bold text-gray-900 dark:text-white">$${Math.round(stats.averageSalary / 1000)}k</p>
            </div>
            
            <div class="glass-card p-6 hover:scale-[1.02] hover:shadow-xl transition-all duration-300 cursor-pointer">
                <div class="flex items-center justify-between mb-4">
                    <div class="p-3 bg-gradient-to-br from-yellow-500 to-yellow-600 rounded-xl shadow-lg">
                        <svg class="w-8 h-8 text-white" fill="currentColor" viewBox="0 0 20 20">
                            <path d="M9.049 2.927c.3-.921 1.603-.921 1.902 0l1.07 3.292a1 1 0 00.95.69h3.462c.969 0 1.371 1.24.588 1.81l-2.8 2.034a1 1 0 00-.364 1.118l1.07 3.292c.3.921-.755 1.688-1.54 1.118l-2.8-2.034a1 1 0 00-1.175 0l-2.8 2.034c-.784.57-1.838-.197-1.539-1.118l1.07-3.292a1 1 0 00-.364-1.118L2.98 8.72c-.783-.57-.38-1.81.588-1.81h3.461a1 1 0 00.951-.69l1.07-3.292z" />
                        </svg>
                    </div>
                    <span class="px-2.5 py-1 bg-yellow-100 dark:bg-yellow-900/30 text-yellow-600 dark:text-yellow-400 text-xs font-bold rounded-full">
                        Top
                    </span>
                </div>
                <p class="text-sm text-gray-600 dark:text-gray-400 font-medium mb-2">Avg. Rating</p>
                <p class="text-4xl font-bold text-gray-900 dark:text-white">${stats.averageRating.toFixed(1)}<span class="text-2xl text-gray-500 dark:text-gray-400">/5.0</span></p>
            </div>
        </div>
        
        <!-- Employee Management -->
        <div class="animate-slide-up">
            <!-- Header with Search and Filters -->
            <div class="flex flex-col lg:flex-row lg:items-center lg:justify-between gap-4 mb-6">
                <div>
                    <h3 class="text-3xl font-bold text-gray-900 dark:text-white mb-2">Employee Management</h3>
                    <p class="text-gray-600 dark:text-gray-400">Manage team, bonuses, and profiles.</p>
                </div>
                <button 
                    id="addEmployeeBtn"
                    class="px-6 py-3 bg-blue-600 text-white font-semibold rounded-lg hover:bg-blue-700 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-blue-500 shadow-lg hover:shadow-xl transform hover:scale-105 transition-all flex items-center justify-center gap-2 whitespace-nowrap"
                >
                    <svg class="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                        <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M12 6v6m0 0v6m0-6h6m-6 0H6" />
                    </svg>
                    <span>Add Talent</span>
                </button>
            </div>
            
            <!-- Search and Filter Bar -->
            <div class="flex flex-col sm:flex-row gap-3 mb-6">
                <!-- Search -->
                <div class="relative flex-1">
                    <div class="absolute inset-y-0 left-0 pl-4 flex items-center pointer-events-none">
                        <svg class="w-5 h-5 text-gray-400" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                            <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M21 21l-6-6m2-5a7 7 0 11-14 0 7 7 0 0114 0z" />
                        </svg>
                    </div>
                    <input 
                        type="text" 
                        id="searchEmployee"
                        placeholder="Search..."
                        class="w-full pl-12 pr-4 py-3 rounded-lg bg-white/50 dark:bg-gray-800/50 border border-gray-300/50 dark:border-gray-600/50 text-gray-900 dark:text-white placeholder-gray-500 dark:placeholder-gray-400 focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent backdrop-blur-sm transition-all"
                    >
                </div>
                
                <!-- Department Filter -->
                <select 
                    id="departmentFilter"
                    class="px-4 py-3 rounded-lg bg-white/50 dark:bg-gray-800/50 border border-gray-300/50 dark:border-gray-600/50 text-gray-900 dark:text-white focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent backdrop-blur-sm transition-all cursor-pointer"
                >
                    ${departments.map(dept => `<option value="${dept}">${dept}</option>`).join('')}
                </select>
            </div>
            
            <!-- Employee Cards Grid -->
            <div id="employeeCardsGrid" class="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-2 xl:grid-cols-3 2xl:grid-cols-4 gap-6">
                <!-- Will be populated by JavaScript -->
            </div>
        </div>
    `;
    
    // Populate cards
    updateEmployeeCards();
    
    // Add event listeners
    document.getElementById('searchEmployee').addEventListener('input', handleEmployeeSearch);
    document.getElementById('departmentFilter').addEventListener('change', handleEmployeeFilter);
    document.getElementById('addEmployeeBtn').addEventListener('click', () => openEmployeeModal());
}
