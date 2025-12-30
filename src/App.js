import React, { useState } from 'react';
import './App.css';
import TimerApp from './components/TimerApp';
import News from './components/News';

function App() {
  // Create a state to store the selected category
  const [category, setCategory] = useState("general");

  return (
    <div className="App">
      <TimerApp />
      <h1>News Application</h1>

      {/* Category buttons */}
      <div>
        <button onClick={() => setCategory("general")}>General</button>
        <button onClick={() => setCategory("technology")}>Technology</button>
        <button onClick={() => setCategory("sports")}>Sports</button>
      </div>

      {/* Passing the category to News component */}
      <News category={category} />

      {/* Optional TimerApp component */}
      {/* <TimerApp /> */}
    </div>
  );
}

export default App;
