import { useState } from "react";

export default function PlayerDetails({ initialPlayerName, symbol }) {
  const [isEditing, setIsEditing] = useState(false);
  const [playerName, setPlayerName] = useState(initialPlayerName);

  let buttonCaption = "Edit";
  let playerNameDetails = <span className="player-name">{playerName}</span>;
  if (isEditing) {
    playerNameDetails = (
      <input type="text" required value={playerName} onChange={handelChange} />
    );
    buttonCaption = "Save";
  }

  function handelChange(event) {
    setPlayerName(event.target.value);
  }

  return (
    <li>
      <span className="player">
        {/* <span className="player-name">{player}</span> */}
        {playerNameDetails}
        <span className="player-symbol">{symbol}</span>
      </span>
      <button onClick={handelClick}> {buttonCaption} </button>
    </li>
  );

  function handelClick() {
    setIsEditing((isEditing) => !isEditing);
  }
}
