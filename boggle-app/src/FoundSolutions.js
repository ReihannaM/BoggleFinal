import React from "react";
import "./FoundSolutions.css";

function FoundSolutions({ words, headerText }) {
  return (
    <div className="Found-solutions-list">
      {words.length > 0 && <h4>{headerText}: {words.length}</h4>}
      <ul>
        {words.map((w) => (
          <li key={w}>{w}</li>
        ))}
      </ul>
    </div>
  );
}

export default FoundSolutions;
