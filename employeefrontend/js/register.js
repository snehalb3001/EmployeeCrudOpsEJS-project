function registerEmployee(event) {
  event.preventDefault();

  const employee = {
    name: document.getElementById("name").value,
    email: document.getElementById("email").value,
    password: document.getElementById("password").value,
    role: "employee",          // self‑registration always employee
    salary: 60000,             // default salary
    gender: document.getElementById("gender").value
  };

  fetch("http://localhost:5000/api/employee/add", {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify({ role: "employee", employee })
  })
  .then(res => res.json())
  .then(data => {
    if (data.success) {
      document.getElementById("registerMessage").innerHTML = `
        <p style="color:green; font-weight:bold;">
          Registration successful! You can now log in.
        </p>
        <button onclick="goToLogin()">Login</button>
      `;
    } else {
      alert(data.message);
    }
  });
}

function goToLogin() {
  window.location.href = "login.html"; // adjust path if needed
}
