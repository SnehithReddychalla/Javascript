const API_URL = "https://jsonplaceholder.typicode.com/users";

// GET - Fetch employees
export const getEmployees = async () => {

  const response = await fetch(API_URL);

  if (!response.ok) {
    throw new Error("Failed to fetch employees");
  }

  return response.json();
};


// POST - Add employee
export const addEmployee = async (employee) => {

  const response = await fetch(API_URL, {
    method: "POST",
    headers: {
      "Content-Type": "application/json"
    },
    body: JSON.stringify(employee)
  });

  if (!response.ok) {
    throw new Error("Failed to add employee");
  }

  return response.json();
};


// PUT - Update complete employee
export const updateEmployee = async (id, employee) => {

  const response = await fetch('${API_URL}/${id}', {
    method: "PUT",
    headers: {
      "Content-Type": "application/json"
    },
    body: JSON.stringify(employee)
  });

  if (!response.ok) {
    throw new Error("Failed to update employee");
  }

  return response.json();
};


// PATCH - Update specific employee details
export const updateEmployeeDetails = async (id, details) => {

  const response = await fetch('${API_URL}/${id}', {
    method: "PATCH",
    headers: {
      "Content-Type": "application/json"
    },
    body: JSON.stringify(details)
  });

  if (!response.ok) {
    throw new Error("Failed to update employee details");
  }

  return response.json();
};


// DELETE - Delete employee
export const deleteEmployee = async (id) => {

  const response = await fetch('${API_URL}/${id}', {
    method: "DELETE"
  });

  if (!response.ok) {
    throw new Error("Failed to delete employee");
  }

  return true;
};