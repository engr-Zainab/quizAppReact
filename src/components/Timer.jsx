import React, { useEffect, useState } from "react";

const Timer = ({ setIsOver }) => {
  const [leftTime, setLeftTime] = useState(60);
  const [displayTime, setDisplayTime] = useState(0);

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
      setIsOver(true);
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
