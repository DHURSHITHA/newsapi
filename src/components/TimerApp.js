import React, { useEffect, useState } from 'react';

function TimerApp() {
  // state to store seconds
  const [seconds, setSeconds] = useState(0);

  // state to check whether timer is running
  const [running, setRunning] = useState(false);

  useEffect(() => {
    let timer;

    if (running) {
      timer = setInterval(() => {
        setSeconds(prev => prev + 1);
      }, 1000);
    }

    // cleanup
    return () => clearInterval(timer);
  }, [running]); // 👈 dependency added

  // handlers
  const handleStart = () => {
    setRunning(true);
  };

  const handlePause = () => {
    setRunning(false);
  };

  const handleReset = () => {
    setRunning(false);
    setSeconds(0);
  };

  return (
    <div>
      <h2>Timer Application</h2>
      <p>{seconds} seconds</p>

      <button onClick={handleStart}>Start</button>
      <button onClick={handlePause}>Pause</button>
      <button onClick={handleReset}>Reset</button>
    </div>
  );
}

export default TimerApp;
