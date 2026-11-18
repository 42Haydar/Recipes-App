import { useState } from "react";
import "./App.css";
import Page1 from "./Page1";
import Page2 from "./Page2";
import Page3 from "./Page3";
import About from "./About"; 

function App() {
  const [currentPage, setCurrentPage] = useState("home");

  if (currentPage === "page1") {
    return <Page1 goHome={() => setCurrentPage("home")} />;
  }

  if (currentPage === "page2") {
    return <Page2 goHome={() => setCurrentPage("home")} />;
  }

  if (currentPage === "page3") {
    return <Page3 goHome={() => setCurrentPage("home")} />;
  }

  if (currentPage === "about") {
    return <About goHome={() => setCurrentPage("home")} />;
  }

  return (
    <div>
      <nav className="navbar">
        <h1 className="logo">Recipes App</h1>
          <ul className="nav-links">
          <li onClick={() => setCurrentPage("about")} style={{ cursor: "pointer" }}>About</li>
        </ul>
      </nav>

      <header className="main-section">
        <h2>Welcome to the App</h2>
        <p>Get started pick below</p>
        
        <button className="cta-btn" onClick={() => setCurrentPage("page1")}>Breakfast</button>
        <button className="cta-btn" onClick={() => setCurrentPage("page2")}>Lunch</button>
        <button className="cta-btn" onClick={() => setCurrentPage("page3")}>Dinner</button>
      </header>

      <footer className="footer">
        <p>Recipes App</p>
      </footer>
    </div>
  );
}

export default App;