document.addEventListener("mousemove", (e) => {

    const ripple = document.createElement("span");

    ripple.classList.add("ripple");

    ripple.style.left = e.clientX + "px";
    ripple.style.top = e.clientY + "px";

    document.body.appendChild(ripple);

    setTimeout(() => {
        ripple.remove();
    }, 1000);

});
let employees = JSON.parse(localStorage.getItem("employees")) || [];

let employeeId = employees.length
    ? Math.max(...employees.map(emp => emp.id)) + 1
    : 1;

displayEmployees();

function addEmployee() {

    const name = document.getElementById("empName").value.trim();
    const age = document.getElementById("empAge").value;
    const department = document.getElementById("empDepartment").value;
    const salary = document.getElementById("empSalary").value;

    if (!name || !age || !department || !salary) {
        alert("Please fill all fields");
        return;
    }

    const employee = {
        id: employeeId++,
        name,
        age,
        department,
        salary
    };

    employees.push(employee);

    saveToLocalStorage();
    displayEmployees();
    clearForm();
}

function displayEmployees() {

    const table = document.getElementById("employeeTable");

    table.innerHTML = "";

    employees.forEach(emp => {

        const row = document.createElement("tr");

        row.innerHTML = `
            <td>${emp.id}</td>
            <td>${emp.name}</td>
            <td>${emp.age}</td>
            <td>${emp.department}</td>
            <td>₹${emp.salary}</td>
            <td>
                <button class="action-btn edit-btn"
                    onclick="editEmployee(${emp.id})">
                    Edit
                </button>

                <button class="action-btn delete-btn"
                    onclick="deleteEmployee(${emp.id})">
                    Delete
                </button>
            </td>
        `;

        table.appendChild(row);
    });
}

function deleteEmployee(id) {

    if (!confirm("Delete this employee?")) {
        return;
    }

    employees = employees.filter(emp => emp.id !== id);

    saveToLocalStorage();
    displayEmployees();
}

function editEmployee(id) {

    const employee = employees.find(emp => emp.id === id);

    document.getElementById("empName").value =
        employee.name;

    document.getElementById("empAge").value =
        employee.age;

    document.getElementById("empDepartment").value =
        employee.department;

    document.getElementById("empSalary").value =
        employee.salary;

    deleteEmployee(id);
}

function searchEmployee() {

    const searchText =
        document.getElementById("search")
        .value
        .toLowerCase();

    const rows =
        document.querySelectorAll("#employeeTable tr");

    rows.forEach(row => {

        const text =
            row.textContent.toLowerCase();

        row.style.display =
            text.includes(searchText)
            ? ""
            : "none";
    });
}

function clearForm() {

    document.getElementById("empName").value = "";
    document.getElementById("empAge").value = "";
    document.getElementById("empDepartment").value = "";
    document.getElementById("empSalary").value = "";
}

function saveToLocalStorage() {

    localStorage.setItem(
        "employees",
        JSON.stringify(employees)
    );
}