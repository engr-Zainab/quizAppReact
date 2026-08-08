import React from "react";
import { useDispatch, useSelector } from "react-redux";
import { toggleTheme } from "../features/theme/themeSlice";

const ThemeToggle = () => {
  const darkMode = useSelector((state) => state.theme.darkMode);
  const dispatch = useDispatch();

  return (
    <div>
      <button
        onClick={() => dispatch(toggleTheme())}
        className="bg-gray-800 text-white px-4 py-2 rounded-lg cursor-pointer"
      >
        {darkMode ? "Dark Mode" : "Light Mode"}
      </button>
    </div>
  );
};

export default ThemeToggle;
