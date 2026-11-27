// Importing useState to hold data, and useEffect to fetch it when the page loads
import { useState, useEffect } from "react";
// Importing the background image for this page
import bgImage from "./page1image.jpeg";

// This component receives goHome and goAbout so the navbar buttons work
function Page1({ goHome, goAbout }) {
  // This state holds the list of recipes. It starts empty.
  const [meals, setMeals] = useState([]);

  // This runs once when the page loads to get the recipes
  useEffect(() => {
    fetch("/api/recipes")
      .then((response) => response.json())
      .then((data) => {
        // Filter to only get breakfast recipes and save them
        const breakfast = data.filter((meal) => meal.category === "breakfast");
        setMeals(breakfast);
      });
  }, []); // The [] means this only runs one time

  return (
    // The main container with the background image
    <div style={{ backgroundImage: `url(${bgImage})`, backgroundSize: "cover", backgroundPosition: "center", minHeight: "100vh", display: "flex", flexDirection: "column" }}>
      
      {/* Navigation bar */}
      <nav className="navbar">
        <h1 className="logo">Recipes App</h1>
        <ul className="nav-links">
          <li onClick={goHome}>Home</li>
          <li onClick={goAbout}>About</li>
        </ul>
      </nav>

      {/* Main content area */}
      <div style={{ flex: 1, padding: "40px 20px" }}>
        <h1>Breakfast Recipes</h1>
        
        {/* Loop through the recipes and show them using the CSS class */}
        {meals.map((meal) => (
          <div key={meal._id} className="recipe-card">
            <h2>{meal.name} ({meal.country})</h2>
            <p><strong>Ingredients:</strong> {meal.ingredients}</p>
            <p><strong>Steps:</strong> {meal.steps}</p>
          </div>
        ))}

        {/* Button to go back to the homepage */}
        <button className="cta-btn" onClick={goHome} style={{ marginTop: "20px" }}>Back to Home</button>
      </div>

      {/* Footer */}
      <footer className="footer">
        <p>Recipes App</p>
      </footer>
    </div>
  );
}

export default Page1;