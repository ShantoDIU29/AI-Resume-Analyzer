
import Navbar from "./components/Navbar";
import Hero from "./components/Hero";
import Features from "./components/Feature";

function App() {
  return (
    <>
      <Navbar />
      <Hero />
      <Features />

      <footer className="bg-gray-900 text-white py-8 text-center">
        <p>© 2026 ResumeAI. All rights reserved.</p>
        <p className="text-gray-400 text-sm mt-2">
          Powered by AI Technology
        </p>
      </footer>
    </>
  );
}

export default App;
