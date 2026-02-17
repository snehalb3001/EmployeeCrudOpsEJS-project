const express = require("express");
const router = express.Router();
const employeeService = require("../service/userservice");


// Login route (Employee or Admin)
router.post("/login", async (req, res) => {
  const { email, password } = req.body;
  const result = await employeeService.loginUser(email, password);
  res.json(result);
});

// Register new employee (Admin only)
router.post("/employee/add", async (req, res) => {
  const { role } = req.body; // role passed from frontend after login
  const employee = req.body.employee;
  const result = await employeeService.registerEmployee(employee, role);
  res.json(result);
});

// View all employees (Admin only)
router.get("/employee/list", async (req, res) => {
  const { role } = req.query; // role passed in query or headers
  const result = await employeeService.viewEmployees(role);
  console.log(result);
  res.json(result);
});

// Update employee details (Admin or Employee)
router.put("/employee/update/:id", async (req, res) => {
  const { role, loggedInUserId } = req.body;
  const id = parseInt(req.params.id);
  const employee = req.body.employee;

  const result = await employeeService.updateEmployee(id, employee, role, loggedInUserId);
  res.json(result);
});

// Update password (Employee only, for self)
router.put("/employee/updatePassword/:id", async (req, res) => {
  const { role, loggedInUserId, password } = req.body;
  const id = parseInt(req.params.id);

  const result = await employeeService.updatePassword(id, password, role, loggedInUserId);
  res.json(result);
});
// Get single employee details (self or admin)
router.get("/employee/:id", async (req, res) => {
  const { role, loggedInUserId } = req.query;
  const id = parseInt(req.params.id);

  if (role === "admin" || (role === "employee" && id === parseInt(loggedInUserId))) {
    const employees = await employeeService.viewEmployees("admin"); // reuse DAO
    const emp = employees.data.find(e => e.id === id);
    console.log(emp);
    return res.json({ success: true, data: emp });
  }

  res.json({ success: false, message: "Unauthorized" });
});

// Delete employee (Admin only)
router.delete("/employee/delete/:id", async (req, res) => {
  const { role } = req.body;
  const id = parseInt(req.params.id);

  const result = await employeeService.deleteEmployee(id, role);
  res.json(result);
});

module.exports = router;