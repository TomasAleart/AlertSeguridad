import Navbar from "./components/Navbar";
import Hero from "./components/Hero";
import Catalog from "./components/Catalog";
import Services from "./components/Services";
import IASimulator from "./components/IASimulator";
import ScheduleCTA from "./components/ScheduleCTA";
import Testimonials from "./components/Testimonials";
import Footer from "./components/Footer";

function App() {
  return (
    <div className="min-h-screen bg-obsidian text-cool-white selection:bg-amber/30">
      <Navbar />
      <main>
        <Hero />
        <Catalog />
        <Services />
        <IASimulator />
        <ScheduleCTA />
        <Testimonials />
      </main>
      <Footer />
    </div>
  );
}

export default App;
