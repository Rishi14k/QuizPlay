import { db } from "../firebase/firebase";
import {
  collection,
  addDoc,
  serverTimestamp,
  query,
  where,
  orderBy,
  limit,
  getDocs,
} from "firebase/firestore";

// Save Score
export const saveScore = async ({
  name,
  quizId,
  quizTitle,
  score,
  percentage,
}) => {
  try {
    await addDoc(collection(db, "leaderboard"), {
      name,
      quizId,
      quizTitle,
      score,
      percentage,
      completedAt: serverTimestamp(),
    });
  } catch (error) {
    console.error("Error saving score:", error);
    throw error;
  }
};

// Get Top 10 Scores for a Quiz
export const getLeaderboard = async (quizId) => {
  try {
    const leaderboardQuery = query(
      collection(db, "leaderboard"),
      where("quizId", "==", quizId),
      orderBy("score", "desc"),
      orderBy("completedAt", "desc"),
      limit(10)
    );

    const snapshot = await getDocs(leaderboardQuery);

    return snapshot.docs.map((doc) => ({
      id: doc.id,
      ...doc.data(),
    }));
  } catch (error) {
    console.error("Error fetching leaderboard:", error);
    return [];
  }
};