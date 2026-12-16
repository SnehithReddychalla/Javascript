import React from "react";

const Button = React.memo(function Button({ handleClick }) {
  console.log("Button rendered");

  return (
    <button onClick={handleClick}>
      Click Child Button
    </button>
  );
});

export default Button;