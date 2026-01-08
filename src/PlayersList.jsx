import React from "react";
import players from "./players";
import Player from "./Player.jsx";

function PlayersList() {
  return (
    <div
      className="d-flex justify-content-center flex-wrap"
      style={{ marginTop: "40px" }}
    >
      {players.map((player, index) => (
        <Player key={index} {...player} />
      ))}
    </div>
  );
}

export default PlayersList;

