// Fetch and display employee details in table format
window.onload = function() {
  const id = localStorage.getItem("userId");
  const role = localStorage.getItem("role");

  fetch(`http://localhost:5000/api/employee/${id}?role=${role}&loggedInUserId=${id}`)
    .then(res => res.json())
    .then(data => {
      if (data.success) {
        const emp = data.data;
        const detailsDiv = document.getElementById("employeeDetails");
        detailsDiv.innerHTML = `
  <table border="1" cellpadding="10" style="margin:auto; border-collapse:collapse;">
    <tr>
      <th>ID</th>
      <th>Name</th>
      <th>Email</th>
      <th>Role</th>
      <th>Salary</th>
      <th>Designation</th>
    </tr>
    <tr>
      <td>${emp.id}</td>
      <td>${emp.name}</td>
      <td>${emp.email}</td>
      <td>${emp.role}</td>
      <td>${emp.salary}</td>
      <td>${emp.designation}</td>
    </tr>
  </table>
`;
      } else {
        alert(data.message);
      }
    });
};
// Show/hide forms
// function showEditForm() {
//   document.getElementById("editForm").style.display = "block";
//   document.getElementById("passwordForm").style.display = "none";
// }

function showEditForm() {
  const id = localStorage.getItem("userId");
  const role = localStorage.getItem("role");

  fetch(`http://localhost:5000/api/employee/${id}?role=${role}&loggedInUserId=${id}`)
    .then(res => res.json())
    .then(data => {
      if (data.success) {
        const emp = data.data;
        document.getElementById("name").value = emp.name;
        document.getElementById("email").value = emp.email;
        document.getElementById("designation").value = emp.designation;
      }
    });

  document.getElementById("editForm").style.display = "block";
  document.getElementById("passwordForm").style.display = "none";
}

function showPasswordForm() {
  document.getElementById("passwordForm").style.display = "block";
  document.getElementById("editForm").style.display = "none";
}

// Update profile (without salary)
// function updateDetails(event) {
//   event.preventDefault();

//   const id = localStorage.getItem("userId");
//   const role = localStorage.getItem("role");

//   const employee = {
//     name: document.getElementById("name").value,
//     email: document.getElementById("email").value,
//     designation: document.getElementById("designation").value
//   };

//   fetch("http://localhost:5000/api/employee/update/" + id, {
//     method: "PUT",
//     headers: { "Content-Type": "application/json" },
//     body: JSON.stringify({ role, loggedInUserId: parseInt(id), employee })
//   })
//   .then(res => res.json())
//   .then(data => alert(data.message));
// }

function updateDetails(event) {
  event.preventDefault();

  const id = localStorage.getItem("userId");
  const role = localStorage.getItem("role");

  const employee = {
    name: document.getElementById("name").value,
    email: document.getElementById("email").value,
    gender: document.getElementById("gender").value
  };

  fetch("http://localhost:5000/api/employee/update/" + id, {
    method: "PUT",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify({ role, loggedInUserId: parseInt(id), employee })
  })
  .then(res => res.json())
  .then(data => {
    alert(data.message);
    if (data.success) {
      loadEmployeeDetails(); // refresh table
    }
  });
}

// Helper function to reload employee details
function loadEmployeeDetails() {
  const id = localStorage.getItem("userId");
  const role = localStorage.getItem("role");

  fetch(`http://localhost:5000/api/employee/${id}?role=${role}&loggedInUserId=${id}`)
    .then(res => res.json())
    .then(data => {
      if (data.success) {
        const emp = data.data;
        const detailsDiv = document.getElementById("employeeDetails");
       detailsDiv.innerHTML = `
  <table border="1" cellpadding="10" style="margin:auto; border-collapse:collapse;">
    <tr>
      <th>ID</th><th>Name</th><th>Email</th><th>Role</th><th>Salary</th><th>Gender</th>
    </tr>
    <tr>
      <td>${emp.id}</td>
      <td>${emp.name}</td>
      <td>${emp.email}</td>
      <td>${emp.role}</td>
      <td>${emp.salary}</td>
      <td>${emp.gender}</td>
    </tr>
  </table>
`;
      }
    });
}

// Call this on page load
window.onload = loadEmployeeDetails;

// Update password
function updatePassword(event) {
  event.preventDefault();

  const id = localStorage.getItem("userId");
  const role = localStorage.getItem("role");
  const newPassword = document.getElementById("newPassword").value;

  fetch("http://localhost:5000/api/employee/updatePassword/" + id, {
    method: "PUT",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify({ role, loggedInUserId: parseInt(id), password: newPassword })
  })
  .then(res => res.json())
  .then(data => alert(data.message));
}