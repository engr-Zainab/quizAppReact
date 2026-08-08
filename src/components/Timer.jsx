import React, { useEffect, useState } from "react";
import { useDispatch } from "react-redux";
import { finishQuiz } from "../features/quiz/quizSlice";
import questions from "../data/questions.json";

const Timer = () => {
  const [leftTime, setLeftTime] = useState(60);
  const [displayTime, setDisplayTime] = useState(0);

  const dispatch = useDispatch();

  useEffect(() => {
    let intervalId = setInterval(() => {
      setLeftTime((prev) => {
        if (prev <= 0) {
          return 0;
        }
        return prev - 1;
      });
    }, 1000);

    return () => {
      clearInterval(intervalId);
    };
  }, []);

  useEffect(() => {
    if (leftTime === 0) {
      dispatch(finishQuiz(questions.length));
    }
    let formattedTime = `${Math.floor(leftTime / 60)
      .toString()
      .padStart(2, 0)} : ${Math.floor(leftTime % 60)
      .toString()
      .padStart(2, 0)}`;
    setDisplayTime(formattedTime);
  }, [leftTime]);

  return <div className="mt-40"> Time Left : {displayTime}</div>;
};

export default Timer;
