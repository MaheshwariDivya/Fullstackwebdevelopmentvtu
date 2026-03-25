import React from "react";
import { BrowserRouter as Router, Routes, Route } from "react-router-dom";
import Home from "./Home";
import FolderArchitect from "./FolderArchitect";

function App() {
  return (
    <Router>
      <Routes>
        <Route path="/" element={<Home />} />
        <Route path="/folder" element={<FolderArchitect />} />
      </Routes>
    </Router>
  );
}

export default App;