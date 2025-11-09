import React from "react";
import { Routes, Route } from "react-router-dom";


import Hero from "./landing/Hero/hero";
import Contact from "./landing/Contact/Contact.js";
import Services from "./landing/Services/Services";
import Team from "./landing/Team/Team";
import Portfolio from "./landing/Team/Portfolio"

function App() {
  return (
    <>
      <Routes>
        <Route path="/" element={<Hero />} />
        <Route path="/contact" element={<Contact />} />
        <Route path="/services" element={<Services />} />
        <Route path="/team" element={<Team />} />
        <Route path="/portfolio" element={<Portfolio />} />
      </Routes>
    </>
  );
}

export default App;
