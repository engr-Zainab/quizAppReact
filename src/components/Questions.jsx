import questions from "../data/questions.json";
import { useDispatch, useSelector } from "react-redux";
import {
  finishQuiz,
  incrementScore,
  nextQuestion,
} from "../features/quiz/quizSlice";

const Questions = () => {
  const currentIndex = useSelector((state) => state.quiz.currentQuestion);
  // const score = useSelector((state) => state.quiz.score);
  const dispatch = useDispatch();

  const handleOptionClick = (selectedOption) => {
    if (selectedOption === questions[currentIndex].answer) {
      dispatch(incrementScore());
    }
    if (currentIndex < questions.length - 1) {
      dispatch(nextQuestion());
    } else {
      dispatch(finishQuiz(questions.length));
    }
  };

  return (
    <div className="mt-3 mb-10 ">
      <h2 className="p-5">{questions[currentIndex].question}</h2>

      <div className="flex flex-col gap-3 justify-center place-items-center">
        {questions[currentIndex].options.map((option, index) => {
          return (
            <button
              key={index}
              className="w-80 bg-gray-700 p-5 rounded-md hover:bg-gray-600 cursor-pointer"
              onClick={() => handleOptionClick(option)}
            >
              {option}
            </button>
          );
        })}
      </div>
    </div>
  );
};

export default Questions;
