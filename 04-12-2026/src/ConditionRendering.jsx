import { useState } from "react";

function ConditionalRendering() {

  const isLoggedIn = true;
  const marks = 45;

  const [show, setShow] = useState(false);

  return (
    <div>
      <h1>Conditional Rendering Examples</h1>

      {/* If Else */}
      <h2>1. If Else</h2>
      {isLoggedIn ? (
        <p>Welcome User</p>
      ) : (
        <p>Please Login</p>
      )}

      {/* Ternary */}
      <h2>2. Ternary Operator</h2>
      <p>
        {marks >= 35 ? "Pass" : "Fail"}
      </p>

      {/* Logical AND */}
      <h2>3. Logical AND</h2>
      {isLoggedIn && <p>User is Logged In</p>}

      {/* Show Hide */}
      <h2>4. Show and Hide</h2>

      <button onClick={() => setShow(!show)}>
        {show ? "Hide" : "Show"}
      </button>

      {show && <p>Hello! Welcome to React</p>}

    </div>
  );
}

export default ConditionalRendering;