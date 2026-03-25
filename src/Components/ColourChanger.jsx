import React, { useState } from "react";

const ColourChanger = () => {
  const [colour, setcolor] = useState("white");

  const changeColor = (newColor) => {
    setcolor(newColor);
  };

  const randomColor = () => {
    const colors = ["red", "blue", "green", "yellow", "purple", "pink"];
    const random = colors[Math.floor(Math.random() * colors.length)];
    setcolor(random);
  };

  return (
    <div
      style={{ backgroundColor: colour }}
      className="border mt-8 rounded-2xl w-[30%] m-auto shadow-2xl text-center p-5"
    >
      <h1 className="font-bold text-2xl text-blue-800">Colour Changer</h1>

      <p>Current Colour: {colour}</p>

      <div className="flex gap-3 justify-center mt-4">
        <button
          onClick={() => changeColor("red")}
          className="text-white p-2 bg-red-500 rounded-lg"
        >
          Red
        </button>
        <button
          onClick={() => changeColor("blue")}
          className="text-white p-2 bg-blue-500 rounded-lg"
        >
          blue
        </button>
        <button
          onClick={() => changeColor("yellow")}
          className="text-white p-2 bg-yellow-500 rounded-lg"
        >
          yellow
        </button>
        <button
          onClick={() => changeColor("green")}
          className="text-white p-2 bg-green-500 rounded-lg"
        >
          green
        </button>

        <button
          onClick={randomColor}
          className="bg-purple-500 text-white px-3 py-1 rounded-lg"
        >
          Random Color
        </button>
      </div>
    </div>
  );
};

export default ColourChanger;
