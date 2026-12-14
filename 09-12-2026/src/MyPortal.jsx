import { createPortal } from "react-dom";

function MyPortal() {
  return createPortal(
    <div>
      <h2>This is React Portal</h2>
      <p>Rendered outside the root element.</p>
    </div>,
    document.getElementById("portal-root")
  );
}

export default MyPortal;