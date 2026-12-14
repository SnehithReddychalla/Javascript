import Modal from "./Modal";

function DeleteConfirmation({ employee, onConfirm, onClose }) {

  return (
    <Modal onClose={onClose}>

      <h2>Delete Employee?</h2>

      <p>
        Are you sure you want to delete {employee.name}?
      </p>

      <button onClick={() => onConfirm(employee.id)}>
        Yes, Delete
      </button>

      <button onClick={onClose}>
        Cancel
      </button>

    </Modal>
  );
}

export default DeleteConfirmation;