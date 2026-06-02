// Navbar.js

import React from "react";

function Navbar() {
  return (
    <nav style={{backgroundColor: "#1e293b",padding: "15px 40px",display: "flex", justifyContent: "space-between", alignItems: "center",}} >
  
      <h2 style={{ color: "white" }}>MyWebsite</h2>
      <ul style={{ display: "flex", listStyle: "none", gap: "25px", color: "white",margin: 0, }}>
        <li>Home</li>
        <li>About</li>
        <li>Services</li>
        <li>Contact</li>
      </ul>
    </nav>
  );
}

export default Navbar;