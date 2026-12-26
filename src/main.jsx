import React from "react";
import ReactDOM from "react-dom/client";

function App() {
  return (
    <div style={{ padding: 20, textAlign: "center" }}>
      <h1>Crane Ka Hisaab</h1>
      <h2>श्री राम क्रेन सर्विस</h2>
      <h3>कुल कमाई: ₹0</h3>
      <h3>कुल खर्च: ₹0</h3>
      <h3>बचा हुआ पैसा: ₹0</h3>
      <p>आपका क्रेन हिसाब ऐप</p>
    </div>
  );
}

ReactDOM.createRoot(document.getElementById("root")).render(<App />);
