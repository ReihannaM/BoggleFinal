import React, { useState } from "react";
import "./GuessInput.css";

function GuessInput({ allSolutions, foundSolutions, correctAnswerCallback }) {
  const [labelText, setLabelText] = useState("Make your first guess!");
  const [input, setInput] = useState("");

  function evaluateInput() {
    if (foundSolutions.includes(input)) {
      setLabelText(`${input} has already been found!`);
    } else if (allSolutions.includes(input)) {
      correctAnswerCallback(input);
      setLabelText(`${input} is correct!`);
    } else {
      setLabelText(`${input} is incorrect!`);
    }
    setInput("");
  }

  function keyPress(e) {
    if (e.key === "Enter") {
      evaluateInput();
    }
  }

  return (
    <div className="Guess-input">
      <div className="Guess-label">{labelText}</div>
      <input
        value={input}
        onKeyPress={keyPress}
        onChange={(e) => setInput(e.target.value)}
        className="Guess-input-box"
      />
    </div>
  );
}

export default GuessInput;
