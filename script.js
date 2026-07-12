// Array to store employee records
let employees = [];

// Selecting elements
const employeeForm = document.getElementById("employeeForm");
const tableBody = document.getElementById("employeeTableBody");
const searchInput = document.querySelector("#search");

// Add new employee
employeeForm.addEventListener("submit", function (event) {

    event.preventDefault();

    const employee = {
        id: Date.now(),
        name: document.getElementById("name").value,
        email: document.getElementById("email").value,
        department: document.getElementById("department").value,
        position: document.getElementById("position").value,
        salary: document.getElementById("salary").value
    };

    employees.push(employee);

    displayEmployees(employees);

    employeeForm.reset();

});

// Display employees in the table
function displayEmployees(employeeArray) {

    tableBody.innerHTML = "";

    employeeArray.forEach(function (employee, index) {

        tableBody.innerHTML += `
            <tr>
                <td>${employee.id}</td>
                <td>${employee.name}</td>
                <td>${employee.email}</td>
                <td>${employee.department}</td>
                <td>${employee.position}</td>
                <td>₹${employee.salary}</td>
                <td>
                    <button class="delete-btn" onclick="deleteEmployee(${index})">
                        Delete
                    </button>
                </td>
            </tr>
        `;

    });

}

// Delete employee
function deleteEmployee(index) {

    employees.splice(index, 1);

    displayEmployees(employees);

}

// Search employee by name or department
searchInput.addEventListener("keyup", function () {

    const value = searchInput.value.toLowerCase();

    const filteredEmployees = employees.filter(function (employee) {

        return (
            employee.name.toLowerCase().includes(value) ||
            employee.department.toLowerCase().includes(value)
        );

    });

    displayEmployees(filteredEmployees);

});