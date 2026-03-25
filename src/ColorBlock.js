import React, { useState, useEffect } from "react";

function ColorBlock() {
  const [color, setColor] = useState("red");

  const changeColor = () => {
    setColor(prevColor => (prevColor === "red" ? "blue" : "red"));
  };

  useEffect(() => {
    console.log("Поточний колір:", color);
  }, [color]);

  return (
    <div style={{ textAlign: "center", marginTop: "50px" }}>
      
      <div
        style={{
          width: "500px",
          height: "500px",
          backgroundColor: color,
          margin: "0 auto",
          border: "2px solid black"
        }}
      ></div>

      <button onClick={changeColor} style={{ marginTop: "20px" }}>
        Змінити колір
      </button>

    </div>
  );
}

export default ColorBlock;