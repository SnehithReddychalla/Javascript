import { useState } from "react";

function EmployeeDashboard() {
  const [isLoggedIn, setIsLoggedIn] = useState(false);
  const [isActive, setIsActive] = useState(true);

  return (
    <div>
      <h2>NYB Infotech Employee Dashboard</h2>

      {/* Ternary Operator */}
      {isLoggedIn ? (
        <div>
          <h3>Welcome, Ramesh!</h3>
          <p>Role: React Developer</p>
          <p>Department: Development</p>

          {/* Conditional Rendering using && */}
          {isActive && <p>Employee is currently Active</p>}

          {/* Ternary Operator */}
          <h4>
            Status: {isActive ? "Active" : "Inactive"}
          </h4>

          <button onClick={() => setIsActive(!isActive)}>
            Change Employee Status
          </button>

          <br /><br />

          <button onClick={() => setIsLoggedIn(false)}>
            Logout
          </button>
        </div>
      ) : (
        <div>
          <h3>Please Login</h3>
          <p>You must login to view employee details.</p>

          <button onClick={() => setIsLoggedIn(true)}>
            Login
          </button>
        </div>
      )}
    </div>
  );
}

export default EmployeeDashboard;