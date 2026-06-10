import { BrowserRouter, Routes, Route }
from "react-router-dom";

import Navbar from ".//navbar";
import Footer from "./footer";

import Home from "./Home";
import Stack from "./stack";
import Projects from "./projects";
import Contact from "./contact";

function App() {
  return (
    <BrowserRouter>

      <Navbar />

      <Routes>

        <Route
          path="/"
          element={<Home />}
        />

        <Route
          path="/stack"
          element={<Stack />}
        />

        <Route
          path="/projects"
          element={<Projects />}
        />

        <Route
          path="/contact"
          element={<Contact />}
        />

      </Routes>

      <Footer />

    </BrowserRouter>
  );
}

export default App;