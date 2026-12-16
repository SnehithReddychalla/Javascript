import { Link } from "react-router-dom";

function Navbar() {
  return (
    <nav>
      <h2>Employee Management</h2>

      <Link to="/">Home</Link>{" | "}
      <Link to="/employees">Employees</Link>{" | "}
      <Link to="/departments">Departments</Link>{" | "}
      <Link to="/reports">Reports</Link>
    </nav>
  );
}

export default Navbar;