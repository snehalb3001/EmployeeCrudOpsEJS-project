const connectDB = require("../util/dbconnect");

// Add new employee
const addEmployee = async (employee) => {
  const sql = "INSERT INTO employees (name, email, password, role, salary, gender) VALUES (?, ?, ?, ?, ?, ?)";
  const params = [employee.name, employee.email, employee.password, employee.role, employee.salary, employee.gender];

  try {
    await connectDB.promise().query(sql, params);
    return "Employee added successfully";
  } catch (error) {
    console.error("Error adding employee:", error.message);
    return "Error adding employee";
  }
};

// Get all employees
const getEmployees = async () => {
  const sql = "SELECT id, name, email, role, salary, gender FROM employees";
  try {
    const [rows] = await connectDB.promise().query(sql);
    return rows;
  } catch (error) {
    console.error("Error fetching employees:", error.message);
    return [];
  }
};

// Find employee by email
// const findEmployeeByEmail = async (email) => {
//   const sql = "SELECT * FROM employees WHERE email = ?";
//   try {
//     const [rows] = await connectDB.promise().query(sql, [email]);
//     console.log(rows+ "in dao")
//     return rows;
    
//   } catch (error) {
//     console.error("Error finding employee:", error.message);
//     return null;
//   }
// };

const findEmployeeByEmail = async (email) => {
  const sql = "SELECT * FROM employees WHERE email = ?";
  const [rows] = await connectDB.promise().query(sql, [email]);
  return rows;
};


// Find employee by ID
const findEmployeeById = async (id) => {
  const sql = "SELECT * FROM employees WHERE id = ?";
  try {
    const [rows] = await connectDB.promise().query(sql, [id]);
    console.log(rows+ " from dao");
    return rows;
  } catch (error) {
    console.error("Error finding employee:", error.message);
    return null;
  }
};

// Update employee details
// const updateEmployee = async (id, employee) => {
//   const sql = "UPDATE employees SET name=?, email=?, department=?, designation=? WHERE id=?";
//   const params = [employee.name, employee.email, employee.department, employee.designation, id];

//   try {
//     await connectDB.promise().query(sql, params);
//     return "Employee updated successfully";
//   } catch (error) {
//     console.error("Error updating employee:", error.message);
//     return "Error updating employee";
//   }
// };

const updateEmployee = async (id, employee, isAdmin) => {
  let sql, params;

  if (isAdmin) {
    sql = "UPDATE employees SET name=?, email=?, salary=?, gender=? WHERE id=?";
    params = [employee.name, employee.email, employee.salary, employee.gender, id];
  } else {
    sql = "UPDATE employees SET name=?, email=?, gender=? WHERE id=?";
    params = [employee.name, employee.email, employee.gender, id];
  }

  await connectDB.promise().query(sql, params);
  return "Employee updated successfully";
};


// Update employee password
const updatePassword = async (id, password) => {
  const sql = "UPDATE employees SET password=? WHERE id=?";
  try {
    await connectDB.promise().query(sql, [password, id]);
    return "Password updated successfully";
  } catch (error) {
    console.error("Error updating password:", error.message);
    return "Error updating password";
  }
};

// Delete employee
const deleteEmployee = async (id) => {
  const sql = "DELETE FROM employees WHERE id=?";
  try {
    await connectDB.promise().query(sql, [id]);
    return "Employee deleted successfully";
  } catch (error) {
    console.error("Error deleting employee:", error.message);
    return "Error deleting employee";
  }
};

module.exports = {
  addEmployee,
  getEmployees,
  findEmployeeByEmail,
  findEmployeeById,
  updateEmployee,
  updatePassword,
  deleteEmployee
};