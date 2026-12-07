import User from "./User";
import withMessage from "./withMessage";

const EnhancedUser = withMessage(User);

function HOCExample() {
  return (
    <div>
      <EnhancedUser />
    </div>
  );
}

export default HOCExample;