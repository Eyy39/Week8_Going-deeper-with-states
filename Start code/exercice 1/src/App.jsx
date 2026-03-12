import React from "react";
import {useState} from "react";
export default function App() {
  const [score, setScore] = useState(0);
  const getScoreBarStyle = () => {
    // 1- Compute width
    // const scoreWidth = `40%`;
    const scoreWidth = `${(score * 10)}%`;
    
    // 2- Compute color (optional)
    let scoreColor;
    if(score <= 2){
      scoreColor = '#ff9800';
    }else if(score >= 3 && score <= 5){
      scoreColor = '#7cab1e';
    }else if(score >= 6 && score <= 8){
      scoreColor = '#a9d453';
    }else if(score >= 9 && score <= 10){
      scoreColor = '#9cc54b';
    }

    // 3 - Return the style object
    return {
      width: scoreWidth,
      backgroundColor: scoreColor,
    };
  };

  return (
    <>
      <div className="score-panel">
        <h1>My Score in React</h1>

        <small>Enter a score (0 to 10): </small>
        <input type="number" min="0" max="10" value={score} onChange={(e) => setScore(Number(e.target.value))}></input>

        <div className="score-bar">
          <div className="score-bar-value" style={getScoreBarStyle()}></div>
        </div>
      </div>
    </>
  );
}
