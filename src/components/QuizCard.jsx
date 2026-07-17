import { Link } from "react-router-dom";
import { BookOpen, Clock, Layers, Trophy, ArrowRight } from "lucide-react";

function QuizCard({ quiz }) {
  const difficultyColor = {
    Easy: "bg-green-100 text-green-700",
    Medium: "bg-yellow-100 text-yellow-700",
    Hard: "bg-red-100 text-red-700",
  };

  return (
   <div className="group relative overflow-hidden rounded-3xl border border-slate-200 dark:border-slate-800 bg-white/80 dark:bg-slate-900/80 backdrop-blur-xl shadow-lg hover:shadow-2xl hover:-translate-y-3 transition-all duration-500">

  <div className="absolute inset-0 bg-gradient-to-br from-indigo-500/5 via-transparent to-purple-500/5 opacity-0 group-hover:opacity-100 transition duration-500"></div>

  <div className="relative overflow-hidden">
    <img
      src={`https://placehold.co/600x400/6366f1/ffffff?text=${encodeURIComponent(
        quiz.title
      )}`}
      alt={quiz.title}
      className="h-52 w-full object-cover transition duration-700 group-hover:scale-110"
    />

    <span
      className={`absolute top-4 right-4 rounded-full px-4 py-1 text-xs font-semibold shadow-lg backdrop-blur ${difficultyColor[quiz.difficulty]}`}
    >
      {quiz.difficulty}
    </span>

    {/* Dark Gradient */}
    <div className="absolute inset-0 bg-gradient-to-t from-black/50 via-black/10 to-transparent"></div>

    <div className="absolute bottom-4 left-5 text-white">
      <h2 className="text-2xl font-bold">
        {quiz.title}
      </h2>

      <p className="text-sm text-slate-200">
        {quiz.category}
      </p>
    </div>
  </div>

  <div className="relative p-6">

    <p className="text-sm leading-6 text-slate-600 dark:text-slate-400 line-clamp-3">
      {quiz.description}
    </p>

    <div className="mt-6 grid grid-cols-2 gap-3">

      <div className="rounded-xl bg-slate-100 dark:bg-slate-800 p-3">
        <div className="flex items-center gap-2 text-indigo-600">
          <Layers size={18} />
          <span className="text-xs font-medium">
            Questions
          </span>
        </div>

        <p className="mt-1 text-lg font-bold dark:text-white">
          {quiz.totalQuestions}
        </p>
      </div>

      <div className="rounded-xl bg-slate-100 dark:bg-slate-800 p-3">
        <div className="flex items-center gap-2 text-orange-500">
          <Clock size={18} />
          <span className="text-xs font-medium">
            Time
          </span>
        </div>

        <p className="mt-1 text-lg font-bold dark:text-white">
          {quiz.timePerQuestion}s
        </p>
      </div>

    </div>

    {/* Button */}
    <Link
      to={`/quiz/${quiz.id}`}
      className="mt-6 flex w-full items-center justify-center gap-2 rounded-2xl bg-gradient-to-r from-indigo-600 to-purple-600 px-5 py-3 font-semibold text-white shadow-lg transition-all duration-300 hover:scale-[1.02] hover:shadow-indigo-500/40"
    >
      <Trophy size={18} />
      Start Quiz
      <ArrowRight
        size={18}
        className="transition group-hover:translate-x-1"
      />
    </Link>

  </div>

</div>
  );
}

export default QuizCard;
