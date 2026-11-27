// Importing useState to keep track of which page we are on
import { useState } from "react";
import "./App.css";

// Importing all the different page components
import Page1 from "./Page1";
import Page2 from "./Page2";
import Page3 from "./Page3";
import About from "./About";

// Importing the homepage background image
import homeImage from "./homepageimage.jpeg";

function App() {
  // This line creates a 'state' variable to remember the current page. 
  // It starts on "home" by default.
  const [currentPage, setCurrentPage] = useState("home");

  // If the state is "page1", show the Page1 component. 
  // We pass it two functions so the buttons inside Page1 can change the page.
  if (currentPage === "page1") {
    return <Page1 goHome={() => setCurrentPage("home")} goAbout={() => setCurrentPage("about")} />;
  }

  // If the state is "page2", show the Page2 component.
  if (currentPage === "page2") {
    return <Page2 goHome={() => setCurrentPage("home")} goAbout={() => setCurrentPage("about")} />;
  }

  // If the state is "page3", show the Page3 component.
  if (currentPage === "page3") {
    return <Page3 goHome={() => setCurrentPage("home")} goAbout={() => setCurrentPage("about")} />;
  }

  // If the state is "about", show the About component.
  if (currentPage === "about") {
    return <About goHome={() => setCurrentPage("home")} />;
  }

  // If the state is "home" (or anything else), show the main homepage.
  return (
    // This div uses the homeImage we imported as the background.
    <div className="app" style={{ backgroundImage: `url(${homeImage})`, backgroundSize: "cover", backgroundPosition: "center" }}>
      
      {/* The top navigation bar */}
      <nav className="navbar">
        <h1 className="logo">Recipes App</h1>
        <ul className="nav-links">
          {/* When clicked, these change the currentPage state */}
          <li onClick={() => setCurrentPage("home")}>Home</li>
          <li onClick={() => setCurrentPage("about")}>About</li>
        </ul>
      </nav>

      {/* The main content section with the welcome text and buttons */}
      <header className="main-section">
        <h2>Welcome to the App</h2>
        <p>Get started pick below</p>
        
        {/* When clicked, these buttons change the currentPage state to show the recipe pages */}
        <button className="cta-btn" onClick={() => setCurrentPage("page1")}>Breakfast</button>
        <button className="cta-btn" onClick={() => setCurrentPage("page2")}>Lunch</button>
        <button className="cta-btn" onClick={() => setCurrentPage("page3")}>Dinner</button>
      </header>

      {/* The bottom footer bar */}
      <footer className="footer">
        <p>Recipes App</p>
      </footer>
    </div>
  );
}

export default App;