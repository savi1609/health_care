function Toast({ message }) {
  return (
    <div style={{ background: "green", color: "white", padding: "10px" }}>
      {message}
    </div>
  );
}

export default Toast;