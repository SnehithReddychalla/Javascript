import Dashboard from "./Dashboard";
import withAuth from "./withAuth";

const ProtectedDashboard = withAuth(Dashboard);

function AuthExample() {
  return (
    <div>
      <ProtectedDashboard />
    </div>
  );
}

export default AuthExample;