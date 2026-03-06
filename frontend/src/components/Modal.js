function Modal({ message, onConfirm, onCancel }) {
  return (
    <div style={{ background: "#00000088", padding: "50px" }}>
      <div style={{ background: "white", padding: "20px" }}>
        <p>{message}</p>
        <button onClick={onConfirm}>Yes</button>
        <button onClick={onCancel}>No</button>
      </div>
    </div>
  );
}

export default Modal;