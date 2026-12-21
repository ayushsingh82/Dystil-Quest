"use client";
import { useState } from "react";
import Icon from "./Icon";

const QUIZ = [
  ["What does Dystil look for?", ["Repeated work", "New passwords", "Games"], 0],
  ["When is the first redaction done?", ["After a week", "Before text is saved", "Never"], 1],
  ["Are anonymous usage counts on by default?", ["No", "Yes"], 1],
  ["In the open source app, where is your work processed?", ["On your machine", "On Dystil's servers"], 0],
];

export default function Quiz() {
  const [answers, setAnswers] = useState({});
  const score = QUIZ.filter(([, , right], i) => answers[i] === right).length;

  return (
    <>
      {QUIZ.map(([q, options, right], i) => (
        <fieldset key={q}>
          <legend>{q}</legend>
          {options.map((o, j) => (
            <label key={o}>
              <input type="radio" name={`q${i}`} onChange={() => setAnswers((a) => ({ ...a, [i]: j }))} /> {o}
              {answers[i] === j && <b> <Icon name={j === right ? "check" : "cross"} /> {j === right ? "Correct" : "Try again"}</b>}
            </label>
          ))}
        </fieldset>
      ))}
      <p role="status"><b>Score: {score} / {QUIZ.length}</b>{score === QUIZ.length && " You understand Dystil!"}</p>
    </>
  );
}
