import { useState } from "react";

function IfElseRendering() {
  const [isLoggedIn, setIsLoggedIn] = useState(false);

  let message;

  if (isLoggedIn) {
    message = <h2>Welcome! You are logged in.</h2>;
  } else {
    message = <h2>Please login to continue.</h2>;
  }

  return (
    <div>
      <h1>If-Else Conditional Rendering</h1>

      {message}

      {isLoggedIn ? (
        <button onClick={() => setIsLoggedIn(false)}>
          Logout
        </button>
      ) : (
        <button onClick={() => setIsLoggedIn(true)}>
          Login
        </button>
      )}
    </div>
  );
}

export default IfElseRendering;