import { Routes, Route, NavLink } from "react-router-dom";
import Home from "./pages/Home";
import About from "./pages/About";
import Health from "./pages/Health";
import "./App.css";

export default function App() {
  return (
    <main>
      <header>
        <nav>
          <NavLink to="/" className="nav-logo">Dan</NavLink>
          <ul>
            <li><NavLink to="/" end>Home</NavLink></li>
            <li><NavLink to="/about">About</NavLink></li>
            <li><NavLink to="/health">Health</NavLink></li>
          </ul>
        </nav>
      </header>

      <Routes>
        <Route path="/" element={<Home />} />
        <Route path="/about" element={<About />} />
        <Route path="/health" element={<Health />} />
      </Routes>

      <footer>
        <p>© 2026 Dan. Built with curiosity.</p>
      </footer>
    </main>
  );
}
