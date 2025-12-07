// Employee Management Data & Functions

// Initialize employees in localStorage if not exists
function initializeEmployees() {
    if (!localStorage.getItem('employees')) {
        const sampleEmployees = [
            {
                id: 1,
                name: 'John Doe',
                email: 'john.doe@company.com',
                phone: '+1 (555) 123-4567',
                department: 'Engineering',
                position: 'Senior Software Engineer',
                salary: 95000,
                joinDate: '2022-01-15',
                status: 'Active',
                avatar: 'JD',
                rating: 4.8
            },
            {
                id: 2,
                name: 'Jane Smith',
                email: 'jane.smith@company.com',
                phone: '+1 (555) 234-5678',
                department: 'Sales',
                position: 'Sales Manager',
                salary: 85000,
                joinDate: '2021-06-20',
                status: 'Active',
                avatar: 'JS',
                rating: 4.9
            },
            {
                id: 3,
                name: 'Mike Johnson',
                email: 'mike.johnson@company.com',
                phone: '+1 (555) 345-6789',
                department: 'Marketing',
                position: 'Marketing Specialist',
                salary: 72000,
                joinDate: '2023-03-10',
                status: 'Active',
                avatar: 'MJ',
                rating: 4.6
            },
            {
                id: 4,
                name: 'Sarah Williams',
                email: 'sarah.williams@company.com',
                phone: '+1 (555) 456-7890',
                department: 'Engineering',
                position: 'Frontend Developer',
                salary: 78000,
                joinDate: '2023-08-01',
                status: 'Active',
                avatar: 'SW',
                rating: 4.7
            },
            {
                id: 5,
                name: 'David Brown',
                email: 'david.brown@company.com',
                phone: '+1 (555) 567-8901',
                department: 'Operations',
                position: 'Operations Manager',
                salary: 88000,
                joinDate: '2020-11-15',
                status: 'Active',
                avatar: 'DB',
                rating: 4.5
            },
            {
                id: 6,
                name: 'Emily Davis',
                email: 'emily.davis@company.com',
                phone: '+1 (555) 678-9012',
                department: 'Sales',
                position: 'Account Executive',
                salary: 68000,
                joinDate: '2023-02-20',
                status: 'Active',
                avatar: 'ED',
                rating: 4.4
            },
            {
                id: 7,
                name: 'Robert Miller',
                email: 'robert.miller@company.com',
                phone: '+1 (555) 789-0123',
                department: 'Engineering',
                position: 'DevOps Engineer',
                salary: 92000,
                joinDate: '2022-09-05',
                status: 'Active',
                avatar: 'RM',
                rating: 4.8
            },
            {
                id: 8,
                name: 'Lisa Anderson',
                email: 'lisa.anderson@company.com',
                phone: '+1 (555) 890-1234',
                department: 'Marketing',
                position: 'Content Manager',
                salary: 70000,
                joinDate: '2023-05-12',
                status: 'Active',
                avatar: 'LA',
                rating: 4.6
            }
        ];
        localStorage.setItem('employees', JSON.stringify(sampleEmployees));
    }
}

// Get all employees
function getEmployees() {
    const employees = localStorage.getItem('employees');
    return employees ? JSON.parse(employees) : [];
}

// Get employee by ID
function getEmployeeById(id) {
    const employees = getEmployees();
    return employees.find(emp => emp.id === parseInt(id));
}

// Add new employee
function addEmployee(employee) {
    const employees = getEmployees();
    const newId = employees.length > 0 ? Math.max(...employees.map(e => e.id)) + 1 : 1;
    employee.id = newId;
    employees.push(employee);
    localStorage.setItem('employees', JSON.stringify(employees));
    return employee;
}

// Update employee
function updateEmployee(id, updatedData) {
    const employees = getEmployees();
    const index = employees.findIndex(emp => emp.id === parseInt(id));
    if (index !== -1) {
        employees[index] = { ...employees[index], ...updatedData };
        localStorage.setItem('employees', JSON.stringify(employees));
        return employees[index];
    }
    return null;
}

// Delete employee
function deleteEmployee(id) {
    const employees = getEmployees();
    const filteredEmployees = employees.filter(emp => emp.id !== parseInt(id));
    localStorage.setItem('employees', JSON.stringify(filteredEmployees));
    return true;
}

// Get employees by department
function getEmployeesByDepartment(department) {
    const employees = getEmployees();
    return department === 'All' ? employees : employees.filter(emp => emp.department === department);
}

// Search employees
function searchEmployees(query) {
    const employees = getEmployees();
    const lowerQuery = query.toLowerCase();
    return employees.filter(emp => 
        emp.name.toLowerCase().includes(lowerQuery) ||
        emp.email.toLowerCase().includes(lowerQuery) ||
        emp.department.toLowerCase().includes(lowerQuery) ||
        emp.position.toLowerCase().includes(lowerQuery)
    );
}

// Get departments
function getDepartments() {
    const employees = getEmployees();
    const departments = [...new Set(employees.map(emp => emp.department))];
    return departments.sort();
}

// Get employee statistics
function getEmployeeStats() {
    const employees = getEmployees();
    return {
        total: employees.length,
        departments: getDepartments().length,
        averageSalary: employees.reduce((sum, emp) => sum + emp.salary, 0) / employees.length,
        averageRating: employees.reduce((sum, emp) => sum + emp.rating, 0) / employees.length
    };
}

// Initialize on load
initializeEmployees();
