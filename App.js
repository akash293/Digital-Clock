import { useState, useEffect } from "react";
import "./style.css";

export default function App() {
  const [time, setTime] = useState("");

  // Format time helper
  function formatTime(val) {
    return val < 10 ? "0" + val : val;
  }

  // Update time every second
  useEffect(() => {
    const timerID = setInterval(() => {
      tick();
    },  );

    return () => clearInterval(timerID);
  }, []);

  function tick() {
    const d = new Date();
    const h = d.getHours();
    const m = d.getMinutes();
    const s = d.getSeconds();

    setTime(
      formatTime(h) + ":" +
      formatTime(m) + ":" +
      formatTime(s)
    );
  }

  return (

<div className="container">
  <div className="clock-box">
    <div className="box-title">
      <span className="digital-title">Digital Clock</span>
    </div>
    <div className="clock">
      <div className="screen"></div>
      <h1 className="time">{time}</h1>
    </div>
  </div>
</div>
  )
}