// View all employees
// View all employees in table format


function addEmployee(event) {
  event.preventDefault();

  const role = localStorage.getItem("role");

  const employee = {
    name: document.getElementById("addName").value,
    email: document.getElementById("addEmail").value,
    password: document.getElementById("addPassword").value,
    role: document.getElementById("addRole").value,
    salary: parseFloat(document.getElementById("addSalary").value),
    gender: document.getElementById("addGender").value
  };

  fetch("http://localhost:5000/api/employee/add", {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify({ role, employee })
  })
  .then(res => res.json())
  .then(data => {
    alert(data.message);
    if (data.success) {
      document.getElementById("addForm").style.display = "none";
      viewEmployees(); // refresh table
    }
  });
}
function viewEmployees() {
  const role = localStorage.getItem("role");

  fetch("http://localhost:5000/api/employee/list?role=" + role)
    .then(res => res.json())
    .then(data => {
      if (data.success && data.data && data.data.length > 0) {
        const listDiv = document.getElementById("employeeList");
        listDiv.style.display="block";

        // Build table with header
        let html = `
          <table class="employee-table">
            <thead>
              <tr>
                <th>ID</th>
                <th>Name</th>
                <th>Email</th>
                <th>Role</th>
                <th>Salary</th>
                <th>Gender</th>
                <th>Actions</th>
              </tr>
            </thead>
            <tbody>
        `;

        // Add rows
        data.data.forEach(emp => {
          html += `
            <tr>
              <td>${emp.id}</td>
              <td>${emp.name}</td>
              <td>${emp.email}</td>
              <td>${emp.role}</td>
              <td>${emp.salary}</td>
              <td>${emp.gender || "N/A"}</td>
              <td><button style="background-color:#d91b2e; color: white; padding: 10px;" onclick="deleteEmployee(${emp.id})">Delete</button></td>
            </tr>
          `;
        });

        html += `</tbody></table>`;
        listDiv.innerHTML = html;
      } else {
        alert(data.message || "No employees found");
      }
    })
    .catch(err => console.error("Error fetching employees:", err));
}

// Delete employee
function deleteEmployee(id) {
  const role = localStorage.getItem("role");

  fetch("http://localhost:5000/api/employee/delete/" + id, {
    method: "DELETE",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify({ role })
  })
  .then(res => res.json())
  .then(data => {
    alert(data.message);
    if (data.success) {
      viewEmployees(); // refresh table immediately
    }
  })
  .catch(err => console.error("Error deleting employee:", err));
}


function showAddForm() {
  document.getElementById("addForm").style.display = "block";
   const listDiv = document.getElementById("employeeList");
   listDiv.style.display="none";
}

function cancelAdd() {
  document.getElementById("addForm").style.display = "none";
}