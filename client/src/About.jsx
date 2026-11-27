// This is the About component. It receives 'goHome' and 'goAbout' from App.jsx so the buttons work.
function About({ goHome, goAbout }) {
  return (
    // This main div wraps the whole page and gives it a green background and full screen height.
    <div style={{ 
      backgroundColor: "rgb(15, 155, 34)", 
      minHeight: "100vh",
      display: "flex",
      flexDirection: "column"
    }}>
      
      {/* This is the top navigation bar */}
      <nav className="navbar">
        <h1 className="logo">Recipes App</h1>
        <ul className="nav-links">
          {/* When you click these words, it changes the page using the functions passed from App.jsx */}
          <li onClick={goHome}>Home</li>
          <li onClick={goAbout}>About</li>
        </ul>
      </nav>

      {/* This div holds all the text. It centers the box on the screen and aligns the text to the left. */}
      <div style={{ flex: 1, padding: "40px 20px", maxWidth: "800px", margin: "0 auto", textAlign: "left" }}>
        <h1 style={{ textAlign: "center" }}>About This App</h1>
        
        {/* Section of text explaining the app (produced using Chatgbt) */}
        <h2>What this app does</h2>
        <p>This app gives you recipe recommendations from Sudan, India, and Indonesia. You can explore dishes that people actually cook at home, not just what you find in restaurants.</p>
        <p>For Sudan, you will find dishes built around staples like kisra and gorrassa.</p>
        <p>For India, you can explore the incredible range of regional cooking.</p>
        <p>For Indonesia, you will discover dishes from across the archipelago.</p>
        
        
        <h2>Why we built this</h2>
        <p>Food is more than just something to eat. It is a way to share who you are. A dish can tell you about a family, a history, and a place.</p>
        <p>So often, food apps treat recipes as just a list of ingredients. We wanted to build something different.</p>
        
        
        <h2>Our promise</h2>
        <p>We are not here to tell you that one version of a dish is the "right" one. Food changes. Families have their own ways of cooking.</p>
        
        {/* This div centers the back button at the bottom of the text */}
        <div style={{ textAlign: "center", marginTop: "30px" }}>
          <button className="cta-btn" onClick={goHome}>Back to Home</button>
        </div>
      </div>

      {/* Bottom footer bar */}
      <footer className="footer">
        <p>Recipes App</p>
      </footer>
    </div>
  );
}

export default About;