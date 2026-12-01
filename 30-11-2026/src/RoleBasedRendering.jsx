import { useState } from "react";

function RoleBasedRendering() {
  const [isLoggedIn, setIsLoggedIn] = useState(false);
  const [role, setRole] = useState("employee");

  function showDashboard() {
    if (!isLoggedIn) {
      return <h2>Please Login First</h2>;
    }

    switch (role) {
      case "admin":
        return <h2>Admin Dashboard - Manage Employees</h2>;

      case "manager":
        return <h2>Manager Dashboard - View Team</h2>;

      case "employee":
        return <h2>Employee Dashboard - View Profile</h2>;

      default:
        return <h2>Access Denied</h2>;
    }
  }

  return (
    <div>
      <h1>Role-Based Rendering</h1>

      <label>Select Role: </label>

      <select
        value={role}
        onChange={(e) => setRole(e.target.value)}
      >
        <option value="admin">Admin</option>
        <option value="manager">Manager</option>
        <option value="employee">Employee</option>
        <option value="guest">Guest</option>
      </select>

      <br /><br />

      {isLoggedIn ? (
        <button onClick={() => setIsLoggedIn(false)}>
          Logout
        </button>
      ) : (
        <button onClick={() => setIsLoggedIn(true)}>
          Login
        </button>
      )}

      <hr />

      {showDashboard()}
    </div>
  );
}

export default RoleBasedRendering;