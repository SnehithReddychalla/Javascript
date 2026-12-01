import { useState } from "react";

function LoginDashboard() {
  const [isLoggedIn, setIsLoggedIn] = useState(false);
  const [userType, setUserType] = useState("employee");

  function showDashboard() {
    switch (userType) {
      case "admin":
        return (
          <div>
            <h2>Admin Dashboard</h2>
            <p>Welcome Admin!</p>
            <p>You can manage employees and view reports.</p>
          </div>
        );

      case "manager":
        return (
          <div>
            <h2>Manager Dashboard</h2>
            <p>Welcome Manager!</p>
            <p>You can manage your team and check team performance.</p>
          </div>
        );

      case "employee":
        return (
          <div>
            <h2>Employee Dashboard</h2>
            <p>Welcome Employee!</p>
            <p>You can view your profile and attendance.</p>
          </div>
        );

      default:
        return <h2>Invalid User Type</h2>;
    }
  }

  return (
    <div>
      <h1>Login / Logout Practice</h1>

      {!isLoggedIn ? (
        <div>
          <h2>Please Login</h2>

          <label>Select User Type: </label>

          <select
            value={userType}
            onChange={(e) => setUserType(e.target.value)}
          >
            <option value="admin">Admin</option>
            <option value="manager">Manager</option>
            <option value="employee">Employee</option>
          </select>

          <br /><br />

          <button onClick={() => setIsLoggedIn(true)}>
            Login
          </button>
        </div>
      ) : (
        <div>
          {showDashboard()}

          <button onClick={() => setIsLoggedIn(false)}>
            Logout
          </button>
        </div>
      )}
    </div>
  );
}

export default LoginDashboard;