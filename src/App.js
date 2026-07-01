import React, { useState, useEffect, useMemo, useCallback } from "react";
function App() {
  const [name, setName] = useState("");
  useEffect(() => {
    alert("Welcome to React Hooks!");
  }, []);
  const [number, setNumber] = useState(5);
  const multiplyByTwo = useMemo(() => {
    console.log("Calculating...");
    return number * 2;
  }, [number]);
  const showWelcome = useCallback(() => {
    alert("Welcome!");
  }, []);

  const showMessage = useCallback(() => {
    alert("Have a Nice Day!");
  }, []);

  return (
    <div style={{ padding: "20px", fontFamily: "Arial" }}>
      <h1>React Hooks Tasks</h1>
      <hr />
      <h2>1. useState - Student Name Display</h2>

      <input
        type="text"
        placeholder="Enter your name"
        value={name}
        onChange={(e) => setName(e.target.value)}
      />

      <h3>Welcome {name}</h3>
      <hr />
      <h2>2. useEffect - Welcome Alert</h2>
      <p>Alert is displayed when the page loads.</p>
      <hr />
      <h2>3. useMemo - Multiply Number by 2</h2>

      <h3>Number: {number}</h3>

      <button onClick={() => setNumber(number + 1)}>
        Increase Number
      </button>
      <h3>Result: {multiplyByTwo}</h3>
      <hr />
      <h2>4. useCallback - Show Welcome Message</h2>

      <button onClick={showWelcome}>Welcome</button>

      <button
        onClick={showMessage}
        style={{ marginLeft: "10px" }}
      >
        Show Message
      </button>
    </div>
  );
}

export default App;