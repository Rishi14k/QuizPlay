import Navbar from "../components/Navbar";
import QuizCard from "../components/QuizCard";
import quizData from "../data/quiz.json";
import { testFirebase } from "../services/firestore";

function Home() {
  return (
   <div className="min-h-screen bg-gradient-to-br from-slate-50 via-white to-blue-50 dark:from-slate-950 dark:via-slate-900 dark:to-slate-950 overflow-hidden">
  <Navbar />

  {/* Background Blur */}
  <div className="absolute top-20 left-10 h-72 w-72 rounded-full bg-blue-400/20 blur-3xl"></div>
  <div className="absolute bottom-20 right-10 h-72 w-72 rounded-full bg-purple-400/20 blur-3xl"></div>

  <main className="relative max-w-7xl mx-auto px-6">


    <section className="py-20 text-center">

      <span className="inline-flex items-center rounded-full border border-blue-200 dark:border-slate-700 bg-white/70 dark:bg-slate-900/60 px-4 py-2 text-sm font-medium backdrop-blur text-white">
        Interactive Learning Platform
      </span>

      <h1 className="mt-8 text-5xl md:text-7xl font-extrabold tracking-tight text-slate-900 dark:text-white leading-tight">
        Master Your Skills
        <span className="block bg-gradient-to-r from-blue-600 via-indigo-500 to-purple-600 bg-clip-text text-transparent">
          One Quiz at a Time
        </span>
      </h1>

      <p className="mx-auto mt-6 max-w-3xl text-lg md:text-xl text-slate-600 dark:text-slate-400 leading-8">
        Challenge yourself with beautifully designed quizzes covering
        programming, aptitude, web development, computer science,
        and much more.
      </p>
    </section>




    <section className="pb-20">

      <div className="flex items-center justify-between mb-10">

        <div>
          <h2 className="text-3xl font-bold text-slate-900 dark:text-white">
            Explore Quizzes
          </h2>

          <p className="mt-2 text-slate-600 dark:text-slate-400">
            Pick your favorite category and start learning.
          </p>
        </div>

      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-3 gap-8">
        {quizData.quizzes.map((quiz) => (
          <QuizCard key={quiz.id} quiz={quiz} />
        ))}
      </div>

    </section>

  </main>
</div>
  );
}

export default Home;
