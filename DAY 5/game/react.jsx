


import React, { useState, useEffect } from "react";

const COLORS = [
  { name: "RED", hex: "#e74c3c" },
  { name: "BLUE", hex: "#3498db" },
  { name: "GREEN", hex: "#2ecc71" },
  { name: "YELLOW", hex: "#f1c40f" },
];

const speak = (text) => {
  if ("speechSynthesis" in window) {
    window.speechSynthesis.cancel();
    window.speechSynthesis.speak(new SpeechSynthesisUtterance(text));
  }
};

export default function App() {
  const [score, setScore] = useState(0);
  const [wordIdx, setWordIdx] = useState(0); // ஆரம்ப வார்த்தை: RED
  const [inkIdx, setInkIdx] = useState(1);   // ஆரம்ப நிறம்: BLUE
  const [time, setTime] = useState(6);
  const [over, setOver] = useState(false);
  const [picked, setPicked] = useState("None");

  const next = () => {
    const w = Math.floor(Math.random() * 4);
    const i = (w + 1 + Math.floor(Math.random() * 3)) % 4;
    setWordIdx(w);
    setInkIdx(i);
    setTime(6);
  };

  useEffect(() => {
    if (over) return;
    const t = setInterval(() => {
      setTime((p) => {
        if (p <= 0.1) {
          setOver(true);
          speak("Game Over");
          return 0;
        }
        return Number((p - 0.1).toFixed(1));
      });
    }, 100);
    return () => clearInterval(t);
  }, [over]);

  const pick = (clickedIdx) => {
    if (over) return;
    setPicked(COLORS[clickedIdx].name);

    if (clickedIdx === inkIdx) {
      speak("Nice");
      setScore((s) => s + 1);
      next();
    } else {
      setOver(true);
      speak("Game Over");
    }
  };

  const reset = () => {
    setScore(0);
    setOver(false);
    setPicked("None");
    next();
  };

  const badge =
    score >= 10 ? { text: "🔥 Legend", bg: "#e74c3c" } :
    score >= 6  ? { text: "⚡ Pro", bg: "#9b59b6" } :
    score >= 3  ? { text: "⭐ Good", bg: "#2ecc71" } :
                  { text: "🌱 Beginner", bg: "#3498db" };

  return (
    <div style={{ display: "flex", justifyContent: "center", alignItems: "center", minHeight: "100vh", background: "#f0f2f5", fontFamily: "system-ui, sans-serif" }}>
      <div style={{ background: "#fff", padding: "35px 40px", borderRadius: 20, boxShadow: "0 8px 24px rgba(0,0,0,0.08)", width: 380, textAlign: "center" }}>
        <h2 style={{ margin: "0 0 8px", fontSize: 26, color: "#2c3e50" }}>🎨 Colour Rush</h2>
        <p style={{ margin: "0 0 12px", fontSize: 14, color: "#7f8c8d" }}>Tap the INK COLOUR, ignore the word!</p>

        <div style={{ display: "flex", justifyContent: "center", alignItems: "center", gap: 10, marginBottom: 15, flexWrap: "wrap" }}>
          <span style={{ background: badge.bg, color: "#fff", padding: "4px 14px", borderRadius: 20, fontSize: 13, fontWeight: "bold" }}>
            {badge.text}
          </span>
          <span style={{ fontSize: 18 }}>
            {score > 0 ? "⭐".repeat(score) : "☆"}
          </span>
        </div>

        <div style={{ display: "flex", justifyContent: "space-between", fontSize: 14, color: "#555", background: "#f8f9fa", padding: "10px 15px", borderRadius: 10, marginBottom: 12 }}>
          <span>Score: <b>{score}</b></span>
          <span>Selected: <b>{picked}</b></span>
          <span>Time: <b>{time.toFixed(1)}s</b></span>
        </div>

        {!over ? (
          <>
            <div style={{ width: "100%", height: 8, background: "#eee", borderRadius: 4, overflow: "hidden", marginBottom: 25 }}>
              <div style={{ height: "100%", transition: "width 0.1s linear", width: `${(time / 6) * 100}%`, background: time < 2 ? "#e74c3c" : "#9b59b6" }} />
            </div>

            <div style={{ fontSize: 52, fontWeight: 800, margin: "20px 0 30px", letterSpacing: 2, color: COLORS[inkIdx].hex }}>
              {COLORS[wordIdx].name}
            </div>

            <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: 12 }}>
              {COLORS.map((c, idx) => (
                <button
                  key={c.name}
                  onClick={() => pick(idx)}
                  style={{ padding: 15, fontSize: 16, fontWeight: "bold", color: "#fff", border: "none", borderRadius: 12, cursor: "pointer", boxShadow: "0 3px 6px rgba(0,0,0,0.1)", background: c.hex }}
                >
                  {c.name}
                </button>
              ))}
            </div>
          </>
        ) : (
          <div style={{ marginTop: 25 }}>
            <p style={{ fontSize: 18, fontWeight: "bold", color: "#333", marginBottom: 20 }}>
              ⏱️ {time === 0 ? "Time's up!" : "Wrong Colour!"} Final Score: {score}
            </p>
            <button
              onClick={reset}
              style={{ background: "#c88ce0", color: "#fff", border: "none", borderRadius: 25, padding: "12px 32px", fontSize: 16, fontWeight: "bold", cursor: "pointer" }}
            >
              Play Again
            </button>
          </div>
        )}
      </div>
    </div>
  );
}
