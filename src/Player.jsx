import React from "react";
import { Card } from "react-bootstrap";

function Player({ name, team, nationality, jerseyNumber, age, imageUrl }) {
  return (
    <Card
      style={{
        width: "18rem",
        margin: "15px",
        boxShadow: "0px 4px 10px rgba(0,0,0,0.4)",
        background: "white",
        color: "black",
      }}
    >
      <Card.Img
        variant="top"
        src={imageUrl}
        alt={name}
        style={{
          height: "250px", // fixed height
          objectFit: "cover", // ensures image covers the area without stretching
        }}
      />

      <Card.Body>
        <Card.Title>{name}</Card.Title>
        <Card.Text>
          <strong>Team:</strong> {team} <br />
          <strong>Nationality:</strong> {nationality} <br />
          <strong>Jersey Number:</strong> {jerseyNumber} <br />
          <strong>Age:</strong> {age}
        </Card.Text>
      </Card.Body>
    </Card>
  );
}

// Default props
Player.defaultProps = {
  name: "Unknown Player",
  team: "Unknown Team",
  nationality: "Unknown",
  jerseyNumber: 0,
  age: 0,
  imageUrl: "https://via.placeholder.com/300x250?text=No+Image",
};

export default Player;
