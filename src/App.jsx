import React from "react";
import { useTheme } from "./context/ThemeContext";
import { BrowserRouter, Route, Routes } from "react-router-dom";
import Home from "./pages/Home";
import Quiz from "./pages/Quiz";
import Result from "./pages/Result";
import NotFound from "./pages/NotFound";
import Leaderboard from "./pages/Leaderboard";

const App = () => {
  const { dark, toggleTheme } = useTheme();

  return (
    <BrowserRouter>
      <Routes>
        <Route path="/" element={<Home />} />
        <Route path="/quiz/:id" element={<Quiz />} />
        <Route path="/result" element={<Result />} />
        <Route path="*" element={<NotFound />} />
        <Route path="/leaderboard/:quizId" element={<Leaderboard />} />
      </Routes>
    </BrowserRouter>
  );
};

export default App;
