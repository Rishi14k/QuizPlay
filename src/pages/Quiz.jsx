import React, { useEffect } from "react";
import { useNavigate, useParams } from "react-router-dom";
import { useQuiz } from "../context/QuizContext";
import quizData from "../data/quiz.json";
import ProgressBar from "../components/ProgressBar";
import QuestionCard from "../components/QuestionCard";

const Quiz = () => {
  const { id } = useParams();
  const { state, dispatch } = useQuiz();
  const navigate = useNavigate()

  useEffect(() => {
    const quiz = quizData.quizzes.find((q) => q.id === id);

    if (quiz) {
      dispatch({
        type: "SET_QUIZ",
        payload: quiz,
      });
    }
  }, [id, dispatch]);

  const handleSelect = (option) => {
    dispatch({
      type: "SELECT_ANSWER",
      payload: option,
    });
  };

  const handleNext = () => {
    const currentQuestion =
      state.currentQuiz.questions[state.currentQuestionIndex];

    dispatch({
      type: "SAVE_ANSWER",
      payload: {
        questionId: currentQuestion.id,
        selectedAnswer: state.selectedAnswer,
        correctAnswer: currentQuestion.correctAnswer,
        isCorrect: state.selectedAnswer === currentQuestion.correctAnswer,
      },
    });

    if (state.selectedAnswer === currentQuestion.correctAnswer) {
      dispatch({
        type: "UPDATE_SCORE",
        payload: currentQuestion.points,
      });
    }

    if (state.currentQuestionIndex === state.currentQuiz.questions.length - 1) {
      dispatch({
        type: "FINISH_QUIZ",
      });

      navigate("/result");

      return;
    }

    dispatch({
      type: "NEXT_QUESTION",
    });
  };

  if (!state.currentQuiz) {
    return (
      <div className="min-h-screen flex items-center justify-center">
        Loading...
      </div>
    );
  }

  const question = state.currentQuiz.questions[state.currentQuestionIndex];

  return (
  <div className="min-h-screen bg-gradient-to-br from-slate-50 via-white to-indigo-50 dark:from-slate-950 dark:via-slate-900 dark:to-slate-950">

  <div className="max-w-4xl mx-auto px-6 py-10">

    {/* Header */}
    <div className="rounded-3xl bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 shadow-lg p-8">

      <div className="flex flex-col md:flex-row md:items-center md:justify-between gap-6">

        <div>
          <span className="text-sm font-semibold text-indigo-600 uppercase tracking-wider">
            Interactive Quiz
          </span>

          <h1 className="mt-2 text-4xl font-bold text-slate-900 dark:text-white">
            {state.currentQuiz.title}
          </h1>

          <p className="mt-2 text-slate-600 dark:text-slate-400">
            Answer carefully. You cannot change your answer later.
          </p>
        </div>

        {/* Question Counter */}
        <div className="rounded-2xl bg-indigo-50 dark:bg-slate-800 px-6 py-4 text-center">

          <p className="text-sm text-slate-500">
            Question
          </p>

          <h2 className="text-3xl font-bold text-indigo-600">
            {state.currentQuestionIndex + 1}
            <span className="text-slate-400">
              /{state.currentQuiz.totalQuestions}
            </span>
          </h2>

        </div>

      </div>

      <div className="mt-8">
        <ProgressBar
          current={state.currentQuestionIndex + 1}
          total={state.currentQuiz.totalQuestions}
        />
      </div>

    </div>

    {/* Question Card */}
    <div className="mt-8 rounded-3xl bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 shadow-xl p-8">

      <QuestionCard
        question={question}
        selectedAnswer={state.selectedAnswer}
        onSelect={handleSelect}
      />

    </div>

    {/* Footer */}
    <div className="mt-8 flex justify-between items-center">

      <div className="text-sm text-slate-500 dark:text-slate-400">
        {state.selectedAnswer
          ? "✅ Answer Selected"
          : "Select an answer to continue"}
      </div>

      <button
        onClick={handleNext}
        disabled={!state.selectedAnswer}
        className="rounded-2xl bg-gradient-to-r from-indigo-600 to-purple-600 px-8 py-4 text-white font-semibold shadow-lg transition-all duration-300 hover:scale-105 hover:shadow-indigo-500/40 disabled:opacity-50 disabled:cursor-not-allowed disabled:hover:scale-100"
      >
        {state.currentQuestionIndex ===
        state.currentQuiz.questions.length - 1
          ? "🏆 Finish Quiz"
          : "Next Question →"}
      </button>

    </div>

  </div>

</div>
  );
};

export default Quiz;
