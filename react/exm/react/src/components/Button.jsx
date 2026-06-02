// Buttons.js

import React from "react";

function Buttons() {

  return (
  <div className="btn" style={{textAlign:"center" , marginTop:"-5"}}>
    <h1 className="text">Welcome Back</h1>
  
      <div>
        <button style={{padding: "8px 15px", marginRight: "10px", border: "none", backgroundColor: "white",borderRadius: "5px", cursor: "pointer", backgroundColor:"#8f979b",}} > Login </button>

        <button  style={{padding: "8px 15px", border: "none",backgroundColor: "#38bdf8", color: "white", borderRadius: "5px", cursor: "pointer", }} > Register </button>
      </div>
  
  </div>
  );
}


export default Buttons;