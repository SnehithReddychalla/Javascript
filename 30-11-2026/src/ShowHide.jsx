import { useState } from "react";

function ShowHide() {
  const [isVisible, setIsVisible] = useState(false);

  return (
    <div>
      <h1>Show and Hide Components</h1>

      <button onClick={() => setIsVisible(true)}>
        Show
      </button>

      <button onClick={() => setIsVisible(false)}>
        Hide
      </button>

      <button onClick={() => setIsVisible(!isVisible)}>
        Toggle
      </button>

      {isVisible && (
        <div>
          <h2>Hello React!</h2>
          <p>This component is displayed dynamically.</p>
        </div>
      )}
    </div>
  );
}

export default ShowHide;