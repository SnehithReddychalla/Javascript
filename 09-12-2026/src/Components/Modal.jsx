import { createPortal } from "react-dom";

function Modal({ children, onClose }) {

  return createPortal(

    <div
      onClick={onClose}
      style={{
        position: "fixed",
        inset: 0,
        background: "rgba(0,0,0,0.5)",
        display: "flex",
        justifyContent: "center",
        alignItems: "center",
        zIndex: 1000
      }}
    >

      <div
        onClick={(event) => event.stopPropagation()}
        style={{
          background: "white",
          padding: "25px",
          borderRadius: "10px",
          width: "350px",
          color: "black"
        }}
      >

        {children}

      </div>

    </div>,

    document.getElementById("portal-root")
  );
}

export default Modal;