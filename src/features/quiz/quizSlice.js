import { createSlice } from "@reduxjs/toolkit";

const initialState = {
  score: 0,
  currentQuestion: 0,
};

const quizSlice = createSlice({
  name: "quiz",
  initialState,
  reducers: {
    nextQuestion(state) {
      state.currentQuestion++;
    },
    incrementScore(state) {
      state.score++;
    },
    resetQuiz(state) {
      state.currentQuestion = 0;
      state.score = 0;
    },
    finishQuiz(state, action) {
      state.currentQuestion = action.payload;
    },
  },
});

export const { nextQuestion, incrementScore, resetQuiz, finishQuiz } =
  quizSlice.actions;

export default quizSlice.reducer;
