import { useEffect, useState } from "react";
import { useParams } from "react-router-dom";
import { getLeaderboard } from "../services/leaderboardService";
import Navbar from "../components/Navbar";

function Leaderboard() {
  const { quizId } = useParams();
  const [scores, setScores] = useState([]);

  useEffect(() => {
    const fetchScores = async () => {
      const data = await getLeaderboard(quizId);
      setScores(data);
    };

    fetchScores();
  }, [quizId]);

  return (
   <div className="min-h-screen bg-gradient-to-br from-slate-50 via-white to-indigo-50 dark:from-slate-950 dark:via-slate-900 dark:to-slate-950">

    <Navbar/>

  <div className="max-w-5xl mx-auto px-6 py-12">

    {/* Header */}
    <div className="text-center mb-12">

      <div className="inline-flex items-center gap-2 rounded-full bg-amber-100 dark:bg-amber-900/30 px-5 py-2 text-amber-600 font-semibold">
        🏆 Global Rankings
      </div>

      <h1 className="mt-6 text-5xl font-extrabold text-slate-900 dark:text-white">
        Leaderboard
      </h1>

      <p className="mt-3 text-lg text-slate-600 dark:text-slate-400">
        See who dominates the quizzes and climb your way to the top.
      </p>

    </div>

    {/* Players */}
    <div className="space-y-5">

      {scores.map((player, index) => {

        const topThree = [
          "border-yellow-400 bg-yellow-50 dark:bg-yellow-900/10",
          "border-gray-400 bg-gray-50 dark:bg-slate-800",
          "border-orange-400 bg-orange-50 dark:bg-orange-900/10",
        ];

        return (

          <div
            key={player.id}
            className={`group flex items-center justify-between rounded-2xl border p-5 shadow-md hover:shadow-xl hover:-translate-y-1 transition-all duration-300
            ${
              index < 3
                ? topThree[index]
                : "border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-900"
            }`}
          >

            {/* Left */}
            <div className="flex items-center gap-5">

              {/* Rank */}
              <div
                className={`flex h-12 w-12 items-center justify-center rounded-full font-bold text-lg
                ${
                  index === 0
                    ? "bg-yellow-500 text-white"
                    : index === 1
                    ? "bg-gray-500 text-white"
                    : index === 2
                    ? "bg-orange-500 text-white"
                    : "bg-indigo-100 text-indigo-600 dark:bg-slate-800 dark:text-indigo-400"
                }`}
              >
                {index === 0
                  ? "🥇"
                  : index === 1
                  ? "🥈"
                  : index === 2
                  ? "🥉"
                  : `#${index + 1}`}
              </div>

              {/* Avatar */}
              <div className="flex h-14 w-14 items-center justify-center rounded-full bg-gradient-to-r from-indigo-500 to-purple-600 text-xl font-bold text-white">
                {player.name.charAt(0).toUpperCase()}
              </div>

              {/* Info */}
              <div>
                <h2 className="text-xl font-bold text-slate-900 dark:text-white">
                  {player.name}
                </h2>

                <p className="text-sm text-slate-500 dark:text-slate-400">
                  Rank #{index + 1}
                </p>
              </div>

            </div>

            {/* Right */}
            <div className="text-right">

              <h2 className="text-2xl font-bold text-indigo-600">
                {player.score}
              </h2>

              <p className="text-sm text-slate-500 dark:text-slate-400">
                {player.percentage}% Accuracy
              </p>

            </div>

          </div>

        );

      })}

    </div>

  </div>

</div>
  );
}

export default Leaderboard;