import "./App.css";
import MenuBar from "./components/MenuBar";
import Toolbar from "./components/Toolbar";
import EditorCanvas from "./components/EditorCanvas";
import { useState } from "react";

function App() {
  return (
    <main className="container">
      <MenuBar />
      <Toolbar />
      <EditorCanvas />
    </main>
  );
}

export default App;
