function SwitchRendering() {

  const role = "admin";

  switch (role) {

    case "admin":
      return <h2>Welcome Admin Dashboard</h2>;

    case "employee":
      return <h2>Welcome Employee Dashboard</h2>;

    case "manager":
      return <h2>Welcome Manager Dashboard</h2>;

    default:
      return <h2>Access Denied</h2>;
  }
}

export default SwitchRendering;