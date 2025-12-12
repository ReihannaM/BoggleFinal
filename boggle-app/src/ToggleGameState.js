import React, { useState } from "react";
import { GAME_STATE } from "./GameState";
import "./ToggleGameState.css";

function ToggleGameState({ gameState, setGameState, setSize, setTotalTime }) {
  const [buttonText, setButtonText] = useState("Start a new game!");
  const [startTime, setStartTime] = useState(0);

  function updateGameState(endTime) {
    if (gameState === GAME_STATE.BEFORE || gameState === GAME_STATE.ENDED) {
      setStartTime(Date.now());
      setGameState(GAME_STATE.IN_PROGRESS);
      setButtonText("End game");
    } else if (gameState === GAME_STATE.IN_PROGRESS) {
      const delta = (endTime - startTime) / 1000.0;
      setTotalTime(delta);
      setGameState(GAME_STATE.ENDED);
      setButtonText("Start a new game!");
    }
  }

  function handleChange(event) {
    setSize(Number(event.target.value));
  }

  return (
    <div className="Toggle-game-state">
      <button onClick={() => updateGameState(Date.now())}>
        {buttonText}
      </button>

      {(gameState === GAME_STATE.BEFORE || gameState === GAME_STATE.ENDED) && (
        <div className="Input-select-size">
          <select onChange={handleChange} defaultValue={3}>
            {[3, 4, 5, 6, 7, 8, 9, 10].map((n) => (
              <option value={n} key={n}>
                {n} x {n}
              </option>
            ))}
          </select>
        </div>
      )}
    </div>
  );
}

export default ToggleGameState;
