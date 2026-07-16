import React, { useState } from "react";
import questions from "./questions.json";

const Questions = ({ setIsOver, setScore }) => {
  const [currentIndex, setCurrentIndex] = useState(0);

  const handleOptionClick = (selectedOption) => {
    if (selectedOption === questions[currentIndex].answer) {
      setScore((prev) => prev + 1);
    }

    if (currentIndex < questions.length - 1) {
      setCurrentIndex((prev) => prev + 1);
    } else {
      setIsOver(true);
    }
  };

  return (
    <div className="mt-5 mb-10 ">
      <h2 className="pb-5">{questions[currentIndex].question}</h2>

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
