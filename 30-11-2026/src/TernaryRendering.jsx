import { useState } from "react";

function TernaryRendering() {
  const [isLoggedIn, setIsLoggedIn] = useState(false);

  return (
    <div>
      <h1>Ternary Conditional Rendering</h1>

      {isLoggedIn ? (
        <>
          <h2>Welcome to Dashboard!</h2>
          <p>You are logged in.</p>

          <button onClick={() => setIsLoggedIn(false)}>
            Logout
          </button>
        </>
      ) : (
        <>
          <h2>Please Login</h2>
          <p>You are logged out.</p>

          <button onClick={() => setIsLoggedIn(true)}>
            Login
          </button>
        </>
      )}
    </div>
  );
}

export default TernaryRendering;