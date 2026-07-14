import { useState } from "react";
import Navbar from "./components/Navbar";
import Hero from "./components/Hero";
import Catalog from "./components/Catalog";
import Services from "./components/Services";
import ScheduleCTA from "./components/ScheduleCTA";
import Testimonials from "./components/Testimonials";
import Footer from "./components/Footer";

export default function App() {
  const [darkMode, setDarkMode] = useState(true);
  
  const toggleTheme = () => setDarkMode(!darkMode);
  return (
    <div className={`transition-colors duration-300 min-h-screen ${darkMode ? "bg-obsidian text-cool-white" : "bg-slate-50 text-slate-900"
    }`}>
      <Navbar darkMode={darkMode} toggleTheme={toggleTheme}/>
      <main>
        <Hero darkMode={darkMode}/>
        <Catalog darkMode={darkMode}/>
        <Services darkMode={darkMode}/>
        <ScheduleCTA darkMode={darkMode}/>
        <Testimonials darkMode={darkMode}/>
      </main>
      <Footer darkMode={darkMode}/>
    </div>
  );
}