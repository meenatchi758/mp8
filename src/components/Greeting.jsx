import React from "react";

function Greeting({ name }) {
  const styles = {
    backgroundColor: "#f0f8ff", // light blue
    color: "#333",
    padding: "20px",
    borderRadius: "12px",
    textAlign: "center",
    fontSize: "1.5rem",
    fontWeight: "bold",
    boxShadow: "0 4px 12px rgba(0,0,0,0.15)",
    minWidth: "250px",
  };

  return <div style={styles}>Hello, {name}!</div>;
}

export default Greeting;
