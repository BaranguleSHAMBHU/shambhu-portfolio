"use client";

import { useState } from "react";

const files = ["a", "b", "c", "d", "e", "f", "g", "h"];
const ranks = [8, 7, 6, 5, 4, 3, 2, 1];

export default function ChessChallenge() {
  const [selected, setSelected] = useState(false);
  const [solved, setSolved] = useState(false);
  const [attempts, setAttempts] = useState(0);
  const [hint, setHint] = useState(false);
  const [message, setMessage] = useState(
    "White to move. Find checkmate in one.",
  );

  function play(square: string) {
    if (solved) return;

    if (square === "g6") {
      setSelected(true);
      setMessage("Queen selected. Choose its destination.");
      return;
    }

    if (!selected) {
      setMessage("Select the white queen on g6 first.");
      return;
    }

    setAttempts((value) => value + 1);

    if (square === "g7") {
      setSolved(true);
      setSelected(false);
      setMessage("Checkmate! Qg7# — excellent move.");
      return;
    }

    setSelected(false);
    setMessage("Not the solution. Select the queen and try again.");
  }

  function reset() {
    setSelected(false);
    setSolved(false);
    setAttempts(0);
    setHint(false);
    setMessage("White to move. Find checkmate in one.");
  }

  function getPiece(square: string) {
    if (square === "h8") return "♚";
    if (square === "f6") return "♔";
    if (square === (solved ? "g7" : "g6")) return "♕";
    return "";
  }

  function getPieceName(square: string) {
    if (square === "h8") return "Black king";
    if (square === "f6") return "White king";
    if (square === (solved ? "g7" : "g6")) {
      return "White queen";
    }
    return "Empty square";
  }

  return (
    <article id="chess" className="lab-chess">
      <div className="interactive-panel-label">02 / STRATEGIC THINKING</div>

      <h3>Make your move.</h3>

      <p className="interactive-description">
        Chess is one of my favourite ways to challenge my strategic thinking.
        Can you solve this puzzle?
      </p>

      <div className="chess-player-info">
        <div>
          <span>PLAYER RATING</span>
          <strong>1600</strong>
        </div>

        <span>CHESS.COM</span>
      </div>

      <div className="chess-board" aria-label="Mate in one chess puzzle">
        {ranks.map((rank, row) =>
          files.map((file, column) => {
            const square = `${file}${rank}`;
            const piece = getPiece(square);
            const light = (row + column) % 2 === 0;

            return (
              <button
                key={square}
                type="button"
                className={[
                  "chess-square",
                  light ? "chess-light" : "chess-dark",
                  selected && square === "g6" ? "chess-selected" : "",
                  solved && square === "g7" ? "chess-winning" : "",
                ].join(" ")}
                aria-label={`${square}: ${getPieceName(square)}`}
                aria-pressed={selected && square === "g6"}
                onClick={() => play(square)}
                disabled={solved}
              >
                {column === 0 && <small className="chess-rank">{rank}</small>}

                {row === 7 && <small className="chess-file">{file}</small>}

                <span
                  aria-hidden="true"
                  className={
                    square === "h8" ? "chess-black-piece" : "chess-white-piece"
                  }
                >
                  {piece}
                </span>
              </button>
            );
          }),
        )}
      </div>

      <div
        className={`chess-message ${solved ? "chess-success" : ""}`}
        aria-live="polite"
      >
        {solved ? "CHALLENGE COMPLETED ✓" : "PUZZLE ACTIVE"}
        <p>{message}</p>
      </div>

      {hint && !solved && (
        <p className="chess-hint">
          The white king protects g7. Use your queen to attack the black king
          from that square.
        </p>
      )}

      <div className="chess-controls">
        <span>Attempts: {attempts}</span>

        <button
          type="button"
          onClick={() => setHint((value) => !value)}
          disabled={solved}
        >
          {hint ? "Hide hint" : "Get hint"}
        </button>

        <button type="button" onClick={reset}>
          Reset
        </button>
      </div>
    </article>
  );
}
