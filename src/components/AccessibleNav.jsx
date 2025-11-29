import { useState } from "react";

export default function AccessibleNav() {
  const [isOpen, setIsOpen] = useState(false);

  return (
    <nav aria-label="Main Navigation">
      <button
        aria-expanded={isOpen}
        aria-controls="navMenu"
        onClick={() => setIsOpen(!isOpen)}
        style={{
          marginBottom: "10px",
          padding: "8px",
          borderRadius: "6px",
          border: "2px solid #333",
          cursor: "pointer"
        }}
      >
        Menu
      </button>

      <ul
        id="navMenu"
        style={{
          display: isOpen ? "block" : "none",
          listStyle: "none",
          paddingLeft: 0
        }}
      >
        <li><a href="#home" className="nav-link">Home</a></li>
        <li><a href="#about" className="nav-link">About</a></li>
        <li><a href="#contact" className="nav-link">Contact</a></li>
      </ul>
    </nav>
  );
}
