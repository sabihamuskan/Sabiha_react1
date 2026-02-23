import React, { useState } from "react";
import "./Game.css";

const Game = () => {
  const [score, setScore] = useState(0);

  const increament = () => {
    if (score === 100) {
      alert("🎉 You win the game!");
      setScore(0);
    }
    else if(score>100){
        alert("you loose");
        setScore(0);
        }
    else {
      setScore(score + 2);
    }
  };

  const decrement = () => {
    if (score > 0) {
      setScore(score - 3);
    }
  };

  const resetScore = () => {
    setScore(0);
  };

  return (
    <div className="game-container">
      <h1>Coin Game</h1>

      <div className="score">{score}</div>

      <div className="buttons">
        <button className="green-btn" onClick={increament}>
          Green Coin
        </button>

        <button className="red-btn" onClick={decrement}>
          Red Coin
        </button>
      </div>

      <button className="reset-btn" onClick={resetScore}>
        Reset
      </button>
    </div>
  );
};

export default Game;