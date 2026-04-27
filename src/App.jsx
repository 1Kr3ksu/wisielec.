import React, { useState } from "react";
import "./App.css";

const words = [
  "python",
  "komputer",
  "programowanie",
  "wisielec",
  "algorytm",
  "klawiatura"
];

function getRandomWord() {
  return words[Math.floor(Math.random() * words.length)];
}

export default function App() {
  const [word, setWord] = useState(getRandomWord());
  const [guessedLetters, setGuessedLetters] = useState([]);
  const [attempts, setAttempts] = useState(6);

  const handleGuess = (letter) => {
    if (guessedLetters.includes(letter) || attempts === 0) return;

    setGuessedLetters([...guessedLetters, letter]);

    if (!word.includes(letter)) {
      setAttempts(attempts - 1);
    }
  };

  const isWinner = word.split("").every((l) => guessedLetters.includes(l));
  const isLoser = attempts === 0;

  const restartGame = () => {
    setWord(getRandomWord());
    setGuessedLetters([]);
    setAttempts(6);
  };

  return (
    <div className="app">
      <h1>🎮 Wisielec</h1>

      <p className="word">
        {word.split("").map((letter, index) => (
          <span key={index} className="letter">
            {guessedLetters.includes(letter) || isLoser ? letter : "_"}
          </span>
        ))}
      </p>

      <p>Pozostałe próby: {attempts}</p>

      <div className="keyboard">
        {"abcdefghijklmnopqrstuvwxyz".split("").map((letter) => (
          <button
            key={letter}
            onClick={() => handleGuess(letter)}
            disabled={guessedLetters.includes(letter) || isWinner || isLoser}
          >
            {letter}
          </button>
        ))}
      </div>

      {isWinner && <p className="win"> Wygrałeś!</p>}
      {isLoser && <p className="lose"> Przegrałeś! Słowo: {word}</p>}

      <button onClick={restartGame} className="restart">
        🔄 Nowa gra
      </button>
    </div>
  );
}