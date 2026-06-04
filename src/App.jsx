import React from "react";
import Navbar from "./components/Navbar";
import Hero from "./components/Hero";
import PodcastGrid from "./components/PodcastGrid";
import Footer from "./components/Footer";
import "./App.css";

function App() {
  return (
    <div className="app">
      <Navbar />
      <Hero />
      <PodcastGrid />
      <Footer />
    </div>
  );
}

export default App;
