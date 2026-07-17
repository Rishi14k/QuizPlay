import { createContext, useContext, useReducer } from "react";

const QuizContext = createContext();

const initialState = {
  currentQuiz: null,
  currentQuestionIndex: 0,
  selectedAnswer: null,
  answers: [],
  score: 0,
  isFinished: false,
};

function quizReducer(state, action) {
  switch (action.type) {
    case "SET_QUIZ":
      return {
        ...initialState,
        currentQuiz: action.payload,
      };
    case "SELECT_ANSWER":
      return {
        ...state,
        selectedAnswer: action.payload,
      };
    case "NEXT_QUESTION":
      return {
        ...state,
        currentQuestionIndex: state.currentQuestionIndex + 1,
        selectedAnswer: null,
      };
    case "UPDATE_SCORE":
      return {
        ...state,
        score: state.score + action.payload,
      };
    case "SAVE_ANSWER":
      return {
        ...state,
        answers: [...state.answers, action.payload],
      };
    case "FINISH_QUIZ":
      return {
        ...state,
        isFinished: true,
      };

    default:
      return state;
  }
}

export function QuizProvider({ children }) {
  const [state, dispatch] = useReducer(quizReducer, initialState);

  return (
    <QuizContext.Provider value={{ state, dispatch }}>
      {children}
    </QuizContext.Provider>
  );
}

export function useQuiz() {
  return useContext(QuizContext);
}
