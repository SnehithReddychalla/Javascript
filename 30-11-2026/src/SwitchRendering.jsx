import { useState } from "react";

function SwitchRendering() {
  const [role, setRole] = useState("employee");

  function showDashboard() {
    switch (role) {
      case "admin":
        return <h2>Welcome to Admin Dashboard</h2>;

      case "employee":
        return <h2>Welcome to Employee Dashboard</h2>;

      case "manager":
        return <h2>Welcome to Manager Dashboard</h2>;

      default:
        return <h2>Access Denied</h2>;
    }
  }

  return (
    <div>
      <h1>Switch Case Rendering</h1>

      <button onClick={() => setRole("admin")}>
        Admin
      </button>

      <button onClick={() => setRole("employee")}>
        Employee
      </button>

      <button onClick={() => setRole("manager")}>
        Manager
      </button>

      <button onClick={() => setRole("guest")}>
        Guest
      </button>

      <hr />

      {showDashboard()}
    </div>
  );
}

export default SwitchRendering;