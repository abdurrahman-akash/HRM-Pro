// Employee Management Functions

// Update Employee Cards
function updateEmployeeCards(employees = null) {
    const employeesToDisplay = employees || getEmployees();
    const grid = document.getElementById('employeeCardsGrid');
    
    if (!grid) return;
    
    if (employeesToDisplay.length === 0) {
        grid.innerHTML = `
            <div class="col-span-full flex flex-col items-center justify-center py-16 text-center">
                <svg class="w-20 h-20 text-gray-300 dark:text-gray-600 mb-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M20 13V6a2 2 0 00-2-2H6a2 2 0 00-2 2v7m16 0v5a2 2 0 01-2 2H6a2 2 0 01-2-2v-5m16 0h-2.586a1 1 0 00-.707.293l-2.414 2.414a1 1 0 01-.707.293h-3.172a1 1 0 01-.707-.293l-2.414-2.414A1 1 0 006.586 13H4" />
                </svg>
                <p class="text-xl font-semibold text-gray-600 dark:text-gray-400 mb-2">No employees found</p>
                <p class="text-gray-500 dark:text-gray-500">Try adjusting your search or filters</p>
            </div>
        `;
        return;
    }
    
    grid.innerHTML = employeesToDisplay.map(employee => `
        <div class="glass-card p-6 hover:shadow-2xl transition-all duration-300 relative group animate-fade-in">
            <!-- Edit & Delete Icons (Hover) -->
            <div class="absolute top-4 right-4 flex gap-2 opacity-0 group-hover:opacity-100 transition-opacity duration-300 z-10">
                <button 
                    onclick="openEmployeeModal('${employee.id}')"
                    class="p-2 bg-blue-600 text-white rounded-lg hover:bg-blue-700 transition-colors shadow-lg"
                    title="Edit"
                >
                    <svg class="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                        <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M11 5H6a2 2 0 00-2 2v11a2 2 0 002 2h11a2 2 0 002-2v-5m-1.414-9.414a2 2 0 112.828 2.828L11.828 15H9v-2.828l8.586-8.586z" />
                    </svg>
                </button>
                <button 
                    onclick="confirmDeleteEmployee('${employee.id}', '${employee.name}')"
                    class="p-2 bg-red-600 text-white rounded-lg hover:bg-red-700 transition-colors shadow-lg"
                    title="Delete"
                >
                    <svg class="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                        <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M19 7l-.867 12.142A2 2 0 0116.138 21H7.862a2 2 0 01-1.995-1.858L5 7m5 4v6m4-6v6m1-10V4a1 1 0 00-1-1h-4a1 1 0 00-1 1v3M4 7h16" />
                    </svg>
                </button>
            </div>
            
            <!-- Profile Section -->
            <div class="flex items-start gap-4 mb-4">
                <!-- Avatar -->
                <div class="relative">
                    <div class="w-16 h-16 rounded-full bg-gradient-to-br ${getDepartmentColor(employee.department)} flex items-center justify-center text-white font-bold text-xl shadow-lg">
                        ${getDepartmentInitials(employee.department)}
                    </div>
                    <div class="absolute -bottom-1 -right-1 w-5 h-5 bg-green-500 border-2 border-white dark:border-gray-800 rounded-full"></div>
                </div>
                
                <!-- Name & Position -->
                <div class="flex-1 min-w-0">
                    <h3 class="text-lg font-bold text-gray-900 dark:text-white truncate">${employee.name}</h3>
                    <p class="text-sm text-gray-600 dark:text-gray-400 truncate">${employee.position}</p>
                    ${getDepartmentBadge(employee.department)}
                </div>
            </div>
            
            <!-- Details -->
            <div class="space-y-2 mb-4">
                <div class="flex items-center gap-2 text-sm">
                    <svg class="w-4 h-4 text-gray-400" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                        <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M3 8l7.89 5.26a2 2 0 002.22 0L21 8M5 19h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v10a2 2 0 002 2z" />
                    </svg>
                    <span class="text-gray-700 dark:text-gray-300 truncate">${employee.email}</span>
                </div>
                
                <div class="flex items-center gap-2 text-sm">
                    <svg class="w-4 h-4 text-gray-400" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                        <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M3 5a2 2 0 012-2h3.28a1 1 0 01.948.684l1.498 4.493a1 1 0 01-.502 1.21l-2.257 1.13a11.042 11.042 0 005.516 5.516l1.13-2.257a1 1 0 011.21-.502l4.493 1.498a1 1 0 01.684.949V19a2 2 0 01-2 2h-1C9.716 21 3 14.284 3 6V5z" />
                    </svg>
                    <span class="text-gray-700 dark:text-gray-300">${employee.phone}</span>
                </div>
                
                <div class="flex items-center justify-between text-sm pt-2">
                    <div>
                        <span class="text-gray-500 dark:text-gray-400">Salary:</span>
                        <span class="font-semibold text-gray-900 dark:text-white ml-1">$${employee.salary.toLocaleString()}</span>
                    </div>
                    <div class="flex items-center gap-1">
                        ${generateStars(employee.rating)}
                        <span class="text-xs font-semibold text-gray-700 dark:text-gray-300 ml-1">${employee.rating.toFixed(1)}</span>
                    </div>
                </div>
            </div>
            
            <!-- Action Buttons -->
            <div class="flex gap-2">
                <button 
                    onclick="openEmployeeModal('${employee.id}')"
                    class="flex-1 px-4 py-2 bg-gray-600 text-white rounded-lg hover:bg-gray-700 transition-colors font-medium text-sm shadow-md hover:shadow-lg transform hover:scale-105 duration-200 flex items-center justify-center gap-2"
                >
                    <svg class="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                        <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M16 7a4 4 0 11-8 0 4 4 0 018 0zM12 14a7 7 0 00-7 7h14a7 7 0 00-7-7z" />
                    </svg>
                    <span>Profile</span>
                </button>
                <button 
                    onclick="openBonusModal('${employee.id}', '${employee.name}')"
                    class="flex-1 px-4 py-2 bg-gradient-to-r from-cyan-500 to-blue-600 text-white rounded-lg hover:from-cyan-600 hover:to-blue-700 transition-all font-medium text-sm shadow-md hover:shadow-lg transform hover:scale-105 duration-200 flex items-center justify-center gap-2"
                >
                    <svg class="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                        <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M12 8c-1.657 0-3 .895-3 2s1.343 2 3 2 3 .895 3 2-1.343 2-3 2m0-8c1.11 0 2.08.402 2.599 1M12 8V7m0 1v8m0 0v1m0-1c-1.11 0-2.08-.402-2.599-1M21 12a9 9 0 11-18 0 9 9 0 0118 0z" />
                    </svg>
                    <span>Bonus</span>
                </button>
            </div>
        </div>
    `).join('');
}

// Employee Search Handler
function handleEmployeeSearch(e) {
    const searchTerm = e.target.value.toLowerCase();
    const departmentFilter = document.getElementById('departmentFilter').value;
    
    let employees = getEmployees();
    
    // Apply department filter
    if (departmentFilter !== 'All') {
        employees = employees.filter(emp => emp.department === departmentFilter);
    }
    
    // Apply search filter
    if (searchTerm) {
        employees = employees.filter(emp => 
            emp.name.toLowerCase().includes(searchTerm) ||
            emp.email.toLowerCase().includes(searchTerm) ||
            emp.position.toLowerCase().includes(searchTerm)
        );
    }
    
    updateEmployeeCards(employees);
}

// Employee Filter Handler
function handleEmployeeFilter(e) {
    const department = e.target.value;
    const searchTerm = document.getElementById('searchEmployee').value.toLowerCase();
    
    let employees = department === 'All' ? getEmployees() : getEmployeesByDepartment(department);
    
    // Apply search if exists
    if (searchTerm) {
        employees = employees.filter(emp => 
            emp.name.toLowerCase().includes(searchTerm) ||
            emp.email.toLowerCase().includes(searchTerm) ||
            emp.position.toLowerCase().includes(searchTerm)
        );
    }
    
    updateEmployeeCards(employees);
}

// Open Employee Modal (Add or Edit)
function openEmployeeModal(employeeId = null) {
    const isEdit = employeeId !== null;
    const employee = isEdit ? getEmployeeById(employeeId) : null;
    const departments = ['Engineering', 'Sales', 'Marketing', 'Operations', 'Finance', 'HR'];
    
    const modalHTML = `
        <div id="employeeModal" class="fixed inset-0 z-50 overflow-y-auto bg-black/50 backdrop-blur-sm flex items-center justify-center p-4 animate-fade-in">
            <div class="glass-card max-w-2xl w-full p-8 animate-slide-up">
                <div class="flex items-center justify-between mb-6">
                    <h2 class="text-2xl font-bold text-gray-900 dark:text-white">${isEdit ? 'Edit Employee' : 'Add New Employee'}</h2>
                    <button onclick="closeEmployeeModal()" class="text-gray-500 hover:text-gray-700 dark:text-gray-400 dark:hover:text-gray-200">
                        <svg class="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                            <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M6 18L18 6M6 6l12 12" />
                        </svg>
                    </button>
                </div>
                
                <form id="employeeForm" class="space-y-4">
                    <div class="grid grid-cols-1 md:grid-cols-2 gap-4">
                        <div>
                            <label class="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-2">Full Name</label>
                            <input 
                                type="text" 
                                id="employeeName" 
                                value="${employee ? employee.name : ''}"
                                class="w-full px-4 py-2 rounded-lg bg-white/50 dark:bg-gray-800/50 border border-gray-300/50 dark:border-gray-600/50 text-gray-900 dark:text-white focus:outline-none focus:ring-2 focus:ring-blue-500"
                                required
                            >
                        </div>
                        
                        <div>
                            <label class="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-2">Email</label>
                            <input 
                                type="email" 
                                id="employeeEmail" 
                                value="${employee ? employee.email : ''}"
                                class="w-full px-4 py-2 rounded-lg bg-white/50 dark:bg-gray-800/50 border border-gray-300/50 dark:border-gray-600/50 text-gray-900 dark:text-white focus:outline-none focus:ring-2 focus:ring-blue-500"
                                required
                            >
                        </div>
                        
                        <div>
                            <label class="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-2">Phone</label>
                            <input 
                                type="tel" 
                                id="employeePhone" 
                                value="${employee ? employee.phone : ''}"
                                class="w-full px-4 py-2 rounded-lg bg-white/50 dark:bg-gray-800/50 border border-gray-300/50 dark:border-gray-600/50 text-gray-900 dark:text-white focus:outline-none focus:ring-2 focus:ring-blue-500"
                                required
                            >
                        </div>
                        
                        <div>
                            <label class="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-2">Position</label>
                            <input 
                                type="text" 
                                id="employeePosition" 
                                value="${employee ? employee.position : ''}"
                                class="w-full px-4 py-2 rounded-lg bg-white/50 dark:bg-gray-800/50 border border-gray-300/50 dark:border-gray-600/50 text-gray-900 dark:text-white focus:outline-none focus:ring-2 focus:ring-blue-500"
                                required
                            >
                        </div>
                        
                        <div>
                            <label class="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-2">Department</label>
                            <select 
                                id="employeeDepartment" 
                                class="w-full px-4 py-2 rounded-lg bg-white/50 dark:bg-gray-800/50 border border-gray-300/50 dark:border-gray-600/50 text-gray-900 dark:text-white focus:outline-none focus:ring-2 focus:ring-blue-500"
                                required
                            >
                                ${departments.map(dept => `<option value="${dept}" ${employee && employee.department === dept ? 'selected' : ''}>${dept}</option>`).join('')}
                            </select>
                        </div>
                        
                        <div>
                            <label class="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-2">Gross Salary ($)</label>
                            <input 
                                type="number" 
                                id="employeeSalary" 
                                value="${employee ? employee.salary : ''}"
                                placeholder="e.g. 65000"
                                oninput="calculateTax()"
                                class="w-full px-4 py-2 rounded-lg bg-white/50 dark:bg-gray-800/50 border border-gray-300/50 dark:border-gray-600/50 text-gray-900 dark:text-white focus:outline-none focus:ring-2 focus:ring-blue-500"
                                required
                            >
                            <div id="taxDisplay" class="mt-2 flex items-center gap-2 text-sm text-gray-600 dark:text-gray-400">
                                <svg class="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                    <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M9 7h6m0 10v-3m-3 3h.01M9 17h.01M9 14h.01M12 14h.01M15 11h.01M12 11h.01M9 11h.01M7 21h10a2 2 0 002-2V5a2 2 0 00-2-2H7a2 2 0 00-2 2v14a2 2 0 002 2z" />
                                </svg>
                                <span>Estimated Tax (15%): <strong id="taxAmount">$0</strong></span>
                            </div>
                        </div>
                        
                        <div>
                            <label class="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-2">Join Date</label>
                            <input 
                                type="date" 
                                id="employeeJoinDate" 
                                value="${employee ? employee.joinDate : ''}"
                                class="w-full px-4 py-2 rounded-lg bg-white/50 dark:bg-gray-800/50 border border-gray-300/50 dark:border-gray-600/50 text-gray-900 dark:text-white focus:outline-none focus:ring-2 focus:ring-blue-500"
                                required
                            >
                        </div>
                        
                        <div>
                            <label class="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-2">Rating (0-5)</label>
                            <input 
                                type="number" 
                                id="employeeRating" 
                                value="${employee ? employee.rating : '4.0'}"
                                min="0" 
                                max="5" 
                                step="0.1"
                                class="w-full px-4 py-2 rounded-lg bg-white/50 dark:bg-gray-800/50 border border-gray-300/50 dark:border-gray-600/50 text-gray-900 dark:text-white focus:outline-none focus:ring-2 focus:ring-blue-500"
                                required
                            >
                        </div>
                    </div>
                    
                    <div class="flex gap-3 pt-4">
                        <button 
                            type="submit" 
                            class="flex-1 px-6 py-3 bg-blue-600 text-white font-semibold rounded-lg hover:bg-blue-700 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-blue-500 shadow-lg hover:shadow-xl transform hover:scale-105 transition-all"
                        >
                            ${isEdit ? 'Update Employee' : 'Add Employee'}
                        </button>
                        <button 
                            type="button" 
                            onclick="closeEmployeeModal()"
                            class="px-6 py-3 bg-gray-600 text-white font-semibold rounded-lg hover:bg-gray-700 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-gray-500 transition-colors"
                        >
                            Cancel
                        </button>
                    </div>
                </form>
            </div>
        </div>
    `;
    
    document.body.insertAdjacentHTML('beforeend', modalHTML);
    
    // Add form submit listener
    document.getElementById('employeeForm').addEventListener('submit', function(e) {
        handleEmployeeSubmit(e, isEdit, employeeId);
    });
    
    // Calculate tax on page load if editing
    if (employee && employee.salary) {
        setTimeout(() => calculateTax(), 100);
    }
}

// Calculate Tax (15%)
function calculateTax() {
    const salaryInput = document.getElementById('employeeSalary');
    const taxAmountEl = document.getElementById('taxAmount');
    
    if (!salaryInput || !taxAmountEl) return;
    
    const salary = parseFloat(salaryInput.value) || 0;
    const taxRate = 0.15; // 15%
    const taxAmount = salary * taxRate;
    
    taxAmountEl.textContent = `$${taxAmount.toLocaleString('en-US', { minimumFractionDigits: 0, maximumFractionDigits: 0 })}`;
}

// Close Employee Modal
function closeEmployeeModal() {
    const modal = document.getElementById('employeeModal');
    if (modal) {
        modal.remove();
    }
}

// Handle Employee Form Submit
function handleEmployeeSubmit(e, isEdit, employeeId) {
    e.preventDefault();
    
    const employeeData = {
        name: document.getElementById('employeeName').value,
        email: document.getElementById('employeeEmail').value,
        phone: document.getElementById('employeePhone').value,
        position: document.getElementById('employeePosition').value,
        department: document.getElementById('employeeDepartment').value,
        salary: parseInt(document.getElementById('employeeSalary').value),
        joinDate: document.getElementById('employeeJoinDate').value,
        rating: parseFloat(document.getElementById('employeeRating').value)
    };
    
    if (isEdit) {
        updateEmployee(employeeId, employeeData);
        showToast('Employee updated successfully!', 'success');
    } else {
        addEmployee(employeeData);
        showToast('Employee added successfully!', 'success');
    }
    
    closeEmployeeModal();
    renderEmployees();
}

// Delete Confirmation Modal
function confirmDeleteEmployee(id, name) {
    const modalHTML = `
        <div id="deleteModal" class="fixed inset-0 z-50 overflow-y-auto bg-black/50 backdrop-blur-sm flex items-center justify-center p-4 animate-fade-in">
            <div class="glass-card max-w-md w-full p-8 animate-slide-up">
                <div class="text-center">
                    <div class="mx-auto flex items-center justify-center h-16 w-16 rounded-full bg-red-100 dark:bg-red-900/30 mb-4">
                        <svg class="h-8 w-8 text-red-600 dark:text-red-400" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                            <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M12 9v2m0 4h.01m-6.938 4h13.856c1.54 0 2.502-1.667 1.732-3L13.732 4c-.77-1.333-2.694-1.333-3.464 0L3.34 16c-.77 1.333.192 3 1.732 3z" />
                        </svg>
                    </div>
                    <h3 class="text-xl font-bold text-gray-900 dark:text-white mb-2">Delete Employee</h3>
                    <p class="text-gray-600 dark:text-gray-400 mb-6">
                        Are you sure you want to delete <span class="font-semibold text-gray-900 dark:text-white">${name}</span>? This action cannot be undone.
                    </p>
                    <div class="flex gap-3">
                        <button 
                            onclick="handleDeleteEmployee('${id}')"
                            class="flex-1 px-6 py-3 bg-red-600 text-white font-semibold rounded-lg hover:bg-red-700 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-red-500 shadow-lg hover:shadow-xl transform hover:scale-105 transition-all"
                        >
                            Delete
                        </button>
                        <button 
                            onclick="closeDeleteModal()"
                            class="flex-1 px-6 py-3 bg-gray-600 text-white font-semibold rounded-lg hover:bg-gray-700 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-gray-500 transition-colors"
                        >
                            Cancel
                        </button>
                    </div>
                </div>
            </div>
        </div>
    `;
    
    document.body.insertAdjacentHTML('beforeend', modalHTML);
}

// Close Delete Modal
function closeDeleteModal() {
    const modal = document.getElementById('deleteModal');
    if (modal) {
        modal.remove();
    }
}

// Handle Delete Employee
function handleDeleteEmployee(id) {
    deleteEmployee(id);
    showToast('Employee deleted successfully!', 'success');
    closeDeleteModal();
    renderEmployees();
}

// Note: openBonusModal is defined in bonusManagement.js
