import { createPortal } from "react-dom";

function Modal({ closeModal }) {
  return createPortal(
    <div style={{
      position: "fixed",
      inset: 0,
      background: "rgba(0,0,0,0.5)",
      display: "flex",
      justifyContent: "center",
      alignItems: "center"
    }}>

      <div style={{
        background: "white",
        padding: "25px",
        borderRadius: "10px"
      }}>

        <h2>Add Employee</h2>

        <input placeholder="Employee Name" />
        <br /><br />

        <input placeholder="Email" />
        <br /><br />

        <button onClick={closeModal}>
          Save
        </button>

        <button onClick={closeModal}>
          Close
        </button>

      </div>
    </div>,
    document.getElementById("portal-root")
  );
}

export default Modal;