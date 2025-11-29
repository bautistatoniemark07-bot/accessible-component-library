import { useState } from "react";
import AccessibleButton from "./components/AccessibleButton";
import AccessibleInputForm from "./components/AccessibleInputForm";
import AccessibleNav from "./components/AccessibleNav";

function App() {
  const [pressed, setPressed] = useState(false);

  return (
    <div style={{ padding: "20px", fontFamily: "Arial" }}>
      <h1>Accessible Component Library</h1>

      <h2>Accessible Button</h2>
      <AccessibleButton
        label="Toggle Me"
        pressed={pressed}
        onClick={() => setPressed(!pressed)}
      />

      <h2>Accessible Input Form</h2>
      <AccessibleInputForm />

      <h2>Accessible Navigation Menu</h2>
      <AccessibleNav />
    </div>
  );
}

export default App;
