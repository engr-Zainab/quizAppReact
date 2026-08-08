import React from "react";
import { useDispatch, useSelector } from "react-redux";
import { resetQuiz } from "../features/quiz/quizSlice";

export const Result = () => {
  const score = useSelector((state) => state.quiz.score);
  const dispatch = useDispatch();

  const handleResetQuiz = () => {
    dispatch(resetQuiz());
  };

  return (
    <div className="mt-80 ">
      {" "}
      Result
      <h2 className="text-gray-900 dark:text-amber-50">
        Your score is : {score}
      </h2>
      <button
        className="bg-gray-800 rounded-2xl p-3 mt-5 text-amber-50 cursor-pointer"
        onClick={handleResetQuiz}
      >
        Play Again!
      </button>
    </div>
  );
};
