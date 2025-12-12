import React from "react";
import "./SummaryResults.css";

function SummaryResults({ words, totalTime }) {
  return (
    <div className="Summary-results-list">
      <h2>SUMMARY</h2>
      <ul>
        <li>Total Words Found: {words.length}</li>
        <li>Total Time: {totalTime} secs</li>
      </ul>
    </div>
  );
}

export default SummaryResults;
