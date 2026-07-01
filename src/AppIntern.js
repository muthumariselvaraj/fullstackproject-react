import './App.css';
import { useState, useEffect} from 'react';
function App() {

  const[freefire, setFreefire] = useState(0);
  const[angry, setAngry] = useState(0);
  useEffect(() => {
  alert("I am useeffect");
},[freefire]);
 useEffect(() => {
  alert("I am useeffect");
},[angry]);
  return (
    <div className="App">
      <header className="App-header">
        <h1>Freefire: {freefire}</h1>
        <button onClick={() => setFreefire(freefire + 1)}>increment</button>
        <h1>Angry: {angry}</h1>
        <button onClick={() => setAngry(angry - 1)}>decrement</button>
      </header>
    </div>
  );
}

export default App;
