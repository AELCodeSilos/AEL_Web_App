import { BrowserRouter, Link, Route, Routes } from "react-router-dom";
import Home from "./pages/Home";
import Studio from "./pages/Studio";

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
      <header style={{ padding: "1rem 2rem", borderBottom: "1px solid #ddd" }}>
        <nav style={{ display: "flex", gap: "1rem" }}>
          <Link to="/">Home</Link>
          <Link to="/studio">Studio</Link>
        </nav>
      </header>

      <Routes>
        <Route path="/" element={<Home />} />
        <Route path="/studio" element={<Studio />} />
        <Route path="*" element={<NotFound />} />
      </Routes>
    </BrowserRouter>
  );
}