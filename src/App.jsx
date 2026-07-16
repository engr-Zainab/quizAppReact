import { useState } from "react";
import "./App.css";
import Questions from "./components/Questions";
import { Result } from "./components/Result";
import Timer from "./components/Timer";

function App() {
  const [isOver, setIsOver] = useState(false);
  const [score, setScore] = useState(0);
  return (
    <>
      {isOver ? (
        <Result score={score} />
      ) : (
        <>
          <Timer setIsOver={setIsOver} />
          <Questions setIsOver={setIsOver} setScore={setScore} />
        </>
      )}
    </>
  );
}

export default App;
