import React from "react";
import Greeting from "./components/Greeting";

function App() {
  return (
    <div className="min-h-screen flex items-center justify-center bg-gradient-to-r from-green-400 to-blue-500">
      <Greeting name="Meena" />
    </div>
  );
}

export default App;
