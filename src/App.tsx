import { BrowserRouter, Link, Route, Routes } from "react-router-dom";
import "./App.css";
import Home from "./pages/Home";
import Studio from "./pages/Studio";
import Articles from "./pages/Articles";
import Contact from "./pages/Contact";
import About from "./pages/About";

function NotFound() {
  return (
    <main style={{ padding: "2rem" }}>
      <h1>404</h1>
      <p>Page not found.</p>
    </main>
  );
}

export default function App() {
  return (
    <BrowserRouter>
      <header>
        <nav>
          <div className="nav-left">
            <Link to="/">Home</Link>
            <Link to="/Articles">Articles</Link>
            <Link to="/Contact">Contact Us</Link>
            <Link to="/About">About Us</Link>
          </div>
          <div className="nav-right">
            <Link to="/Studio" className="studio-btn">AEL Robotics Studio</Link>
          </div>
        </nav>
      </header>

      <Routes>
        <Route path="/" element={<Home />} />
        <Route path="/Studio" element={<Studio />} />
        <Route path="/Articles" element={<Articles />} />
        <Route path="/Contact" element={<Contact />} />
        <Route path="/About" element={<About />} />
        <Route path="*" element={<NotFound />} />
      </Routes>
    </BrowserRouter>
  );
}