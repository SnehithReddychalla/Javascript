import React, { useRef } from "react";

function FocusExample() {

  const inputRef = useRef(null);

  const handleFocus = () => {
    inputRef.current.focus();
  };

  return (
    <div>
      <h2>Login Form</h2>

      <input
        ref={inputRef}
        type="text"
        placeholder="Enter Username"
      />

      <br /><br />

      <button onClick={handleFocus}>
        Focus Input
      </button>

    </div>
  );
}

export default FocusExample;