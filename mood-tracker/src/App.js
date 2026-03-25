import React, { useState } from "react";

function App() {
    const [mood, setMood] = useState("Neutral");
    const [bgColor, setBgColor] = useState("#f0f0f0");

    const changeMood = (newMood, color) => {
        setMood(newMood);
        setBgColor(color);
    };

    return (
        <div style={{
            backgroundColor: bgColor,
            height: "100vh",
            display: "flex",
            flexDirection: "column",
            justifyContent: "center",
            alignItems: "center",
            fontFamily: "Arial",
            textAlign: "center"
        }}>
            <h1>Mood Tracker</h1>
            <h2>Your Mood: {mood}</h2>

            <p style={{ fontSize: "18px" }}>
                Select your mood to change the theme!
            </p>

            <div style={{ marginTop: "20px" }}>
                <button
                    style={{ margin: "10px", padding: "10px 20px", fontSize: "16px" }}
                    onClick={() => changeMood("😊 Happy", "#fff176")}
                >
                    Happy
                </button>

                <button
                    style={{ margin: "10px", padding: "10px 20px", fontSize: "16px" }}
                    onClick={() => changeMood("😢 Sad", "#90caf9")}
                >
                    Sad
                </button>

                <button
                    style={{ margin: "10px", padding: "10px 20px", fontSize: "16px" }}
                    onClick={() => changeMood("😡 Angry", "#ef9a9a")}
                >
                    Angry
                </button>

                <button
                    style={{ margin: "10px", padding: "10px 20px", fontSize: "16px" }}
                    onClick={() => changeMood("😴 Tired", "#d1c4e9")}
                >
                    Tired
                </button>
            </div>
        </div>
    );
}

export default App;