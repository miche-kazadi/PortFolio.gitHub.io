import React from "react";
import { BrowserRouter, Routes, Route } from "react-router-dom";
import Home from "./compoments/home";
import About from "./compoments/about";
import Nav from "./compoments/nav";
import Project from "./compoments/project";
import Connect from "./compoments/connect";
import Footer from "./compoments/footer";

function App() {
  return (
    <BrowserRouter>
      <Nav />
      <Routes>
        <Route path="/" element={<Home />} />
        <Route path="/about" element={<About />} />
        <Route path="/project" element={<Project />} />
        <Route path="/connect" element={<Connect />} />
      </Routes>
      <Footer />
    </BrowserRouter>
  );
}

export default App;
