export default function AccessibleButton({ label, onClick, pressed }) {
  return (
    <button
      onClick={onClick}
      aria-pressed={pressed}
      className="accessible-btn"
      style={{
        padding: "10px 16px",
        borderRadius: "6px",
        border: "2px solid #1a1a1a",
        background: pressed ? "#444" : "#fff",
        color: pressed ? "#fff" : "#000",
        cursor: "pointer"
      }}
    >
      {label}
    </button>
  );
}
