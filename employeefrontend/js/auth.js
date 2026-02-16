// Login function
function login(event) {
  event.preventDefault();

  const email = document.getElementById("email").value;
  const password = document.getElementById("password").value;

  fetch("http://localhost:5000/api/login", {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify({ email, password })
  })
  .then(res => res.json())
  .then(data => {
    alert(data.message);
    if (data.success) {
      // Save user info in localStorage
      localStorage.setItem("userId", data.id);
      localStorage.setItem("role", data.role);

      // Redirect based on role
      if (data.role === "admin") {
        window.location.href = "admin-dashboard.html";
      } else {
        window.location.href = "employee-dashboard.html";
      }
    }
  });
}

// Register Employee (Admin only)
function registerEmployee(event) {
  event.preventDefault();

  const employee = {
    name: document.getElementById("name").value,
    email: document.getElementById("email").value,
    password: document.getElementById("password").value,
    salary: document.getElementById("salary").value,
    gender: document.getElementById("gender").value,
    role: "employee"
  };

  const role = localStorage.getItem("role");

  fetch("http://localhost:5000/api/employee/add", {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify({ role, employee })
  })
  .then(res => res.json())
  .then(data => alert(data.message));
}