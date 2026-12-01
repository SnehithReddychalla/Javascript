import { useState } from "react";

function LogicalAndRendering() {
  const [showMessage, setShowMessage] = useState(false);

  return (
    <div>
      <h1>Logical AND Rendering</h1>

      <button onClick={() => setShowMessage(!showMessage)}>
        Show / Hide Message
      </button>

      {showMessage && (
        <h2>Hello! This message is visible.</h2>
      )}
    </div>
  );
}

export default LogicalAndRendering;