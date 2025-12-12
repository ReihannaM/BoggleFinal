import React, { useState, useEffect, useMemo } from 'react';
import { GAME_STATE } from './GameState';
import ToggleGameState from './ToggleGameState';
import Board from './Board';
import GuessInput from './GuessInput';
import FoundSolutions from './FoundSolutions';
import SummaryResults from './SummaryResults';
import logo from './logo.png';
import './App.css';

function App() {
  // Mock endpoint JSON
  const obj = require('./Boggle_Solutions_Endpoint.json');

  // --- STATE VARIABLES ---
  const [allSolutions, setAllSolutions] = useState([]);      // solver word list
  const [foundSolutions, setFoundSolutions] = useState([]);  // words the user entered
  const [gameState, setGameState] = useState(GAME_STATE.BEFORE);
  const [grid, setGrid] = useState([]);                      // 2d board array
  const [totalTime, setTotalTime] = useState(0);
  const [size, setSize] = useState(3);                       // grid size
  const [game, setGame] = useState({});                      // selected endpoint entry

  // Cache JSON as a Map
  const myMap = useMemo(() => new Map(Object.entries(obj)), [obj]);

  // Whenever a new grid loads → update allSolutions list
  useEffect(() => {
    if (game && game.solutions) {
      setAllSolutions(game.solutions);
    }
  }, [grid, game]);

  // When we move into IN_PROGRESS → fetch new game from mock endpoint
  useEffect(() => {
    if (gameState === GAME_STATE.IN_PROGRESS) {
      const g = myMap.get(size.toString());  // RETURNS { grid: [...], solutions: [...] }
      setGame(g);
      setGrid(g.grid);
      setFoundSolutions([]);
    }
  }, [gameState, size, myMap]);

  // When a correct answer is found
  function correctAnswerFound(answer) {
    console.log("Correct:", answer);
    setFoundSolutions([...foundSolutions, answer]);
  }

  return (
    <div className="App">

      {/* Logo */}
      <img src={logo} width="25%" height="25%" className="logo" alt="Bison Boggle Logo" />

      {/* Start / Stop controls */}
      <ToggleGameState
        gameState={gameState}
        setGameState={(s) => setGameState(s)}
        setSize={(s) => setSize(s)}
        setTotalTime={(t) => setTotalTime(t)}
      />

      {/* IN PROGRESS SCREEN */}
      {gameState === GAME_STATE.IN_PROGRESS && (
        <div>
          <Board board={grid} />

          <GuessInput
            allSolutions={allSolutions}
            foundSolutions={foundSolutions}
            correctAnswerCallback={correctAnswerFound}
          />

          <FoundSolutions
            headerText="Solutions you've found:"
            words={foundSolutions}
          />
        </div>
      )}

      {/* ENDED SCREEN */}
      {gameState === GAME_STATE.ENDED && (
        <div>
          <Board board={grid} />

          <SummaryResults
            words={foundSolutions}
            totalTime={totalTime}
          />

          <FoundSolutions
            headerText="Missed Words (wordsize > 3):"
            words={allSolutions}
          />
        </div>
      )}
    </div>
  );
}

export default App;
