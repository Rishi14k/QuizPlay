import React, { useContext, useState } from 'react'
import { useNavigate } from 'react-router-dom'
import { useQuiz } from '../context/QuizContext'
import { CircleCheck, CircleX, RotateCcw, Target, Trophy } from 'lucide-react'
import {saveScore } from '../services/leaderboardService'

const Result = () => {
  const navigate = useNavigate()
  const {state,dispatch} = useQuiz()

  const [name,setName] = useState('')

    if (!state.currentQuiz) {
    return (
      <div className="min-h-screen flex items-center justify-center text-xl">
        No Quiz Found
      </div>
    );
  }

  const totalQuestions = state.currentQuiz.questions.length

  const correctAnswers = state.answers.filter(
    (answer)=> answer.isCorrect
  ).length

  const wrongAnswers = totalQuestions - correctAnswers

  const percentage = Math.round(
    (correctAnswers/totalQuestions) * 100
  )

  let performance = ""
  let badgeColor = ""
  
   if (percentage >= 90) {
    performance = "Excellent 🎉";
    badgeColor = "bg-green-100 text-green-700";
  } else if (percentage >= 70) {
    performance = "Great Job 👏";
    badgeColor = "bg-blue-100 text-blue-700";
  } else if (percentage >= 50) {
    performance = "Good 👍";
    badgeColor = "bg-yellow-100 text-yellow-700";
  } else {
    performance = "Keep Practicing 💪";
    badgeColor = "bg-red-100 text-red-700";
  }

  const handlePlayAgain = ()=>{
    dispatch({
      type:"RESET_QUIZ"
    })

    navigate("/")
  }

const handleSaveScore = async () => {
  if (!name.trim()) {
    alert("Please enter your name");
    return;
  }

  try {
    await saveScore({
      name,
      quizId: state.currentQuiz.id,
      quizTitle: state.currentQuiz.title,
      score: state.score,
      percentage,
    });

    alert("Score saved successfully!");

    navigate(`/leaderboard/${state.currentQuiz.id}`);
  } catch (error) {
    alert("Failed to save score.");
    console.error(error);
  }
};
  
  return (
     <div className="min-h-screen bg-gray-50 dark:bg-slate-950">

      <div className="max-w-4xl mx-auto py-12 px-5">

        <div className="bg-white dark:bg-slate-900 rounded-3xl shadow-xl p-8">

          {/* Header */}

          <div className="text-center mb-10">

            <div className="w-20 h-20 rounded-full bg-indigo-100 flex items-center justify-center mx-auto mb-4">

              <Trophy className="text-indigo-600" size={40} />

            </div>

            <h1 className="text-4xl font-bold dark:text-white">
              Quiz Completed
            </h1>

            <p className="text-gray-500 mt-2">
              Here's how you performed.
            </p>

          </div>

          {/* Stats */}

          <div className="grid md:grid-cols-4 gap-5 mb-10 text-taupe-950">

            <div className="bg-indigo-50 rounded-2xl p-5 text-center">

              <Target
                className="mx-auto mb-3 text-indigo-600"
                size={30}
              />

              <h3 className="text-3xl font-bold">
                {state.score}
              </h3>

              <p className="text-gray-600">
                Score
              </p>

            </div>

            <div className="bg-green-50 rounded-2xl p-5 text-center">

              <CircleCheck
                className="mx-auto mb-3 text-green-600"
                size={30}
              />

              <h3 className="text-3xl font-bold">
                {correctAnswers}
              </h3>

              <p className="text-gray-600">
                Correct
              </p>

            </div>

            <div className="bg-red-50 rounded-2xl p-5 text-center">

              <CircleX
                className="mx-auto mb-3 text-red-600"
                size={30}
              />

              <h3 className="text-3xl font-bold">
                {wrongAnswers}
              </h3>

              <p className="text-gray-600">
                Wrong
              </p>

            </div>

            <div className="bg-yellow-50 rounded-2xl p-5 text-center">

              <h3 className="text-3xl font-bold">
                {percentage}%
              </h3>

              <p className="text-gray-600">
                Percentage
              </p>

            </div>

          </div>

          {/* Performance */}

          <div className="text-center mb-8">

            <span
              className={`px-5 py-3 rounded-full text-lg font-semibold ${badgeColor}`}
            >
              {performance}
            </span>

          </div>

          {/* Name */}

          <div className="mb-6">

            <label className="block mb-2 font-medium dark:text-white">
              Enter Your Name
            </label>

            <input
              type="text"
              placeholder="John Doe"
              value={name}
              onChange={(e) => setName(e.target.value)}
              className="w-full border rounded-xl p-4 dark:bg-slate-800 dark:border-slate-700 dark:text-white"
            />

          </div>

          {/* Buttons */}

          <div className="flex flex-col sm:flex-row gap-4">

            <button
              onClick={handleSaveScore}
              className="flex-1 bg-indigo-600 hover:bg-indigo-700 text-white py-4 rounded-xl font-semibold"
            >
              Save Score
            </button>

            <button
              onClick={handlePlayAgain}
              className="flex items-center justify-center gap-2 flex-1 border dark:border-slate-700 py-4 rounded-xl font-semibold dark:text-white hover:bg-gray-100 dark:hover:bg-slate-800"
            >
              <RotateCcw size={20} />

              Play Again

            </button>

          </div>

        </div>

      </div>

    </div>
  )
}

export default Result