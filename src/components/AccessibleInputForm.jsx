import { useState } from "react";

export default function AccessibleInputForm() {
  const [value, setValue] = useState("");
  const [error, setError] = useState("");

  const handleSubmit = (e) => {
    e.preventDefault();
    if (value.trim() === "") {
      setError("This field is required.");
    } else {
      setError("");
      alert("Form Submitted!");
    }
  };

  return (
    <form onSubmit={handleSubmit} aria-describedby="formDescription">
      <p id="formDescription">Please fill out the form below.</p>

      <label htmlFor="nameInput">Name</label>
      <input
        id="nameInput"
        type="text"
        aria-invalid={error ? "true" : "false"}
        aria-describedby="errorMessage"
        value={value}
        onChange={(e) => setValue(e.target.value)}
        style={{
          display: "block",
          marginTop: "4px",
          marginBottom: "12px",
          padding: "8px",
          border: "2px solid #333",
          borderRadius: "6px"
        }}
      />

      {error && (
        <p id="errorMessage" style={{ color: "red" }}>
          {error}
        </p>
      )}

      <button type="submit">Submit</button>
    </form>
  );
}
