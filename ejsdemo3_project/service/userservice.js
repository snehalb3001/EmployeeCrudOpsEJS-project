const employeeDao = require("../dao/logindao");

// const employeeDao = require("../dao/employeedao");

// Login (Employee or Admin)
// const loginUser = async (email, password) => {
//   const user = await employeeDao.findEmployeeByEmail(email);

//   if (!user || user.length === 0) {
//     return { success: false, message: "User not found" };
//   }

//   // Simple password check (no hashing)
//   if (user[0].password !== password) {
//     return { success: false, message: "Invalid password" };
//   }

//   // Return user details (id + role) so frontend can store them
//   return {
//     success: true,
//     message: "Login successful",
//     id: user[0].id,
//     role: user[0].role,
//     name: user[0].name,
//     email: user[0].email
//   };
// };

const loginUser = async (email, password) => {
  const user = await employeeDao.findEmployeeByEmail(email);
  console.log(user + "service");
  if (!user || user.length === 0) return { success: false, message: "User not found" };

  if (user[0].password !== password) return { success: false, message: "Invalid password" };

  return {
    success: true,
    message: "Login successful",
    id: user[0].id,
    role: user[0].role,
    name: user[0].name,
    email: user[0].email,
    salary: user[0].salary,
    gender: user[0].gender
  };
};

// Update employee details
const updateEmployee = async (id, employee, role, loggedInUserId) => {
  if (role === "admin") {
    await employeeDao.updateEmployee(id, employee, true);
    return { success: true, message: "Employee updated successfully" };
  }

  if (role === "employee" && id === loggedInUserId) {
    await employeeDao.updateEmployee(id, employee, false);
    return { success: true, message: "Your details updated successfully (salary not editable)" };
  }

  return { success: false, message: "Unauthorized: Cannot update other employees" };
};


// Register new employee (Admin only)
const registerEmployee = async (employee, role) => {
  // if (role !== "admin") {
  //   return { success: false, message: "Unauthorized: Only admin can add employees" };
  // }

  const existing = await employeeDao.findEmployeeByEmail(employee.email);
  if (existing && existing.length > 0) {
    return { success: false, message: "Employee already exists" };
  }

  await employeeDao.addEmployee(employee);
  return { success: true, message: "Employee registered successfully" };
};

// View all employees (Admin only)
const viewEmployees = async (role) => {
  if (role !== "admin") {
    return { success: false, message: "Unauthorized: Only admin can view all employees" };
  }

  const employees = await employeeDao.getEmployees();
  return { success: true, data: employees };
};

// Update employee details
// const updateEmployee = async (id, employee, role, loggedInUserId) => {
//   if (role === "admin" || (role === "employee" && id === loggedInUserId)) {
//     await employeeDao.updateEmployee(id, employee);
//     return { success: true, message: "Details updated successfully" };
//   }
//   return { success: false, message: "Unauthorized: Cannot update other employees" };
// };

// Update password (Employee only, for self)
const updatePassword = async (id, password, role, loggedInUserId) => {
  if (role === "employee" && id === loggedInUserId) {
    await employeeDao.updatePassword(id, password);
    return { success: true, message: "Password updated successfully" };
  }
  return { success: false, message: "Unauthorized: Cannot update password for others" };
};

// Delete employee (Admin only)
const deleteEmployee = async (id, role) => {
  if (role !== "admin") {
    return { success: false, message: "Unauthorized: Only admin can delete employees" };
  }

  await employeeDao.deleteEmployee(id);
  return { success: true, message: "Employee deleted successfully" };
};

module.exports = {
  loginUser,
  registerEmployee,
  viewEmployees,
  updateEmployee,
  updatePassword,
  deleteEmployee
};