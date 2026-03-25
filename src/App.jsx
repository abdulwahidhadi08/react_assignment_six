import { useState } from "react";
import reactLogo from "./assets/react.svg";
import viteLogo from "/vite.svg";
import "./App.css";
import ClickTracker from "./Components/ClickTracker";
import ColourChanger from "./Components/ColourChanger";

function App() {
  return (
    <div>
      <h1 className="border text-center">hello world</h1>
      <ClickTracker />
      <ColourChanger />
    </div>
  );
}

export default App;
