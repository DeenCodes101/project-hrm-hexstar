/**
 * HexStarHR - Employee Management JavaScript
 * Simulates a database using JavaScript arrays and objects.
 */

// ============================================
// SIMULATED EMPLOYEE DATABASE
// ============================================

/**
 * Array of employee objects - acts as our "database".
 * Each employee has: id, fullName, department, position, email, phone
 */
let employees = [
  {
    id: 'EMP001001',
    fullName: 'Solomon Sebbayor',
    department: 'Human Resources',
    position: 'HR Manager',
    email: 'solomon.sebbayor@hexstarhr.com',
    phone: '+233 (0) 54-123-4567'
  },
  {
    id: 'EMP001007',
    fullName: 'Grace Ama Boateng',
    department: 'Human Resources',
    position: 'HR Assistant',
    email: 'grace.ama-boateng@hexstarhr.com',
    phone: '+233 (0) 54-125-5571'
  },
  {
    id: 'EMP001002',
    fullName: 'Nasaadeen Insah',
    department: 'Information Technology',
    position: 'Software Developer',
    email: 'nasaadeen.insah@hexstarhr.com',
    phone: '+233 (0) 54-124-4568'
  },
  {
    id: 'EMP001003',
    fullName: 'Mohammed Aminu',
    department: 'Finance',
    position: 'Financial Analyst',
    email: 'mohammed.aminu@hexstarhr.com',
    phone: '+233 (0) 54-125-4569'
  },
  {
    id: 'EMP001006',
    fullName: 'Sarah Koomson',
    department: 'Finance',
    position: 'Assistant Financial Analyst',
    email: 'sarah.koomson@hexstarhr.com',
    phone: '+233 (0) 54-125-5570'
  },
  {
    id: 'EMP001004',
    fullName: 'Belinda Boakye',
    department: 'Marketing',
    position: 'Marketing Specialist',
    email: 'belinda.boakye@hexstarhr.com',
    phone: '+233 (0) 54-126-4570'
  },
  {
    id: 'EMP001008',
    fullName: 'David Thompson',
    department: 'Marketing',
    position: 'Assistant Marketing Specialist',
    email: 'david.thompso@hexstarhr.com',
    phone: '+233 (0) 54-126-5570'
  },
  {
    id: 'EMP001005',
    fullName: 'Bilal Abdul-Rahman',
    department: 'Operations',
    position: 'Operations Manager',
    email: 'bilal.abdul-rahman@hexstarhr.com',
    phone: '+233 (0) 54-127-4571'
  }
];

// Counter for generating new employee IDs
let employeeIdCounter = 6;

// ============================================
// RENDER EMPLOYEE TABLE
// ============================================

/**
 * Displays employees in the HTML table.
 * @param {Array} employeeList - Array of employee objects to display
 */
function renderEmployeeTable(employeeList) {
  const tableBody = document.getElementById('employeeTableBody');
  if (!tableBody) return;

  // Clear existing rows
  tableBody.innerHTML = '';

  // Show message if no employees found
  if (employeeList.length === 0) {
    tableBody.innerHTML =
      '<tr><td colspan="6" style="text-align:center; padding:2rem;">No employees found.</td></tr>';
    return;
  }

  // Create a table row for each employee
  employeeList.forEach(function (employee) {
    const row = document.createElement('tr');
    row.innerHTML =
      '<td>' + employee.id + '</td>' +
      '<td>' + employee.fullName + '</td>' +
      '<td>' + employee.department + '</td>' +
      '<td>' + employee.position + '</td>' +
      '<td>' + employee.email + '</td>' +
      '<td>' + employee.phone + '</td>';
    tableBody.appendChild(row);
  });
}

// ============================================
// SEARCH EMPLOYEES
// ============================================

/**
 * Filters employees based on search input.
 * Searches across name, department, position, and ID.
 */
function searchEmployees() {
  const searchInput = document.getElementById('employeeSearch');
  if (!searchInput) return;

  const searchTerm = searchInput.value.toLowerCase().trim();

  // If search is empty, show all employees
  if (searchTerm === '') {
    renderEmployeeTable(employees);
    return;
  }

  // Filter employees whose fields match the search term
  const filtered = employees.filter(function (emp) {
    return (
      emp.id.toLowerCase().includes(searchTerm) ||
      emp.fullName.toLowerCase().includes(searchTerm) ||
      emp.department.toLowerCase().includes(searchTerm) ||
      emp.position.toLowerCase().includes(searchTerm) ||
      emp.email.toLowerCase().includes(searchTerm)
    );
  });

  renderEmployeeTable(filtered);
}

// ============================================
// ADD NEW EMPLOYEE (Form Submission)
// ============================================

/**
 * Generates a new unique employee ID.
 */
function generateEmployeeId() {
  const id = 'EMP' + String(employeeIdCounter).padStart(3, '0');
  employeeIdCounter++;
  return id;
}

/**
 * Handles the employee registration form submission.
 */
function handleEmployeeForm(event) {
  event.preventDefault();

  // Get form field values
  const fullName = document.getElementById('empFullName');
  const department = document.getElementById('empDepartment');
  const position = document.getElementById('empPosition');
  const email = document.getElementById('empEmail');
  const phone = document.getElementById('empPhone');

  // Validate all fields
  let isValid = true;
  isValid = validateField(fullName, 'empNameError', isNotEmpty) && isValid;
  isValid = validateField(department, 'empDeptError', isNotEmpty) && isValid;
  isValid = validateField(position, 'empPosError', isNotEmpty) && isValid;
  isValid = validateField(email, 'empEmailError', isValidEmail) && isValid;
  isValid = validateField(phone, 'empPhoneError', isValidPhone) && isValid;

  if (!isValid) return;

  // Create new employee object and add to array
  const newEmployee = {
    id: generateEmployeeId(),
    fullName: fullName.value.trim(),
    department: department.value,
    position: position.value.trim(),
    email: email.value.trim(),
    phone: phone.value.trim()
  };

  employees.push(newEmployee);

  // Update the table and show success message
  renderEmployeeTable(employees);
  showSuccessMessage('empSuccessMsg');

  // Reset the form
  event.target.reset();
}

// ============================================
// INITIALIZE EMPLOYEE PAGE
// ============================================

document.addEventListener('DOMContentLoaded', function () {
  // Display initial employee data
  renderEmployeeTable(employees);

  // Set up search functionality
  const searchInput = document.getElementById('employeeSearch');
  if (searchInput) {
    searchInput.addEventListener('input', searchEmployees);
  }

  // Set up form submission
  const employeeForm = document.getElementById('employeeForm');
  if (employeeForm) {
    employeeForm.addEventListener('submit', handleEmployeeForm);
  }
});
