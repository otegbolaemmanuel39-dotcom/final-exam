import { useEffect } from "react";

function StudentCard({ name, course, level }) {
  const cardStyle = {
    border: "1px solid #ccc",
    borderRadius: "10px",
    padding: "16px",
    width: "260px",
    boxShadow: "0 2px 6px rgba(0,0,0,0.15)",
    backgroundColor: "#f9f9f9",
  };

  return (
    <div style={cardStyle}>
      <h2>{name}</h2>
      <p><strong>Course:</strong> {course}</p>
      <p><strong>Level:</strong> {level}</p>
    </div>
  );
}

export default StudentCard;


