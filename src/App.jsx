import "./App.css";
import Questions from "./components/Questions";
import questions from "./data/questions.json";
import { Result } from "./components/Result";
import Timer from "./components/Timer";
import { useSelector } from "react-redux";
import ThemeToggle from "./components/ThemeToggle";

function App() {
  const currentQuestion = useSelector((state) => state.quiz.currentQuestion);
  const isOver = currentQuestion >= questions.length;
  const darkMode = useSelector((state) => state.theme.darkMode);

  return (
    <div className={darkMode ? "dark min-h-screen" : "min-h-screen"}>
      <ThemeToggle />
      {isOver ? (
        <Result />
      ) : (
        <>
          <Timer />
          <Questions />
        </>
      )}
    </div>
  );
}

export default App;
