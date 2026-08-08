import { configureStore } from "@reduxjs/toolkit";
import quizReducer from "../features/quiz/quizSlice";
import themeReducer from "../features/theme/themeSlice";

export const store = configureStore({
  reducer: { quiz: quizReducer, theme: themeReducer },
});
