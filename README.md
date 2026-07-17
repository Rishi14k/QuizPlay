# 🎯 Quiz Player

A modern and responsive Quiz Player application built with **React.js** and **Firebase Firestore**. Users can select quizzes, answer timed questions, view their results, and save their scores to a global leaderboard.

## 🚀 Live Features

- 📚 Multiple quizzes loaded from JSON
- 🎨 Responsive and modern UI
- ⏱️ Countdown timer for each question
- 📊 Progress bar
- ✅ One answer selection per question
- ➡️ Auto move to next question when timer ends
- 📈 Result page with score summary
- 🏆 Firebase Firestore Leaderboard
- 🔄 Play Again functionality

---

# 🛠️ Tech Stack

- React.js (Vite)
- React Router
- Tailwind CSS
- Firebase Firestore
- Context API

---

# 📂 Project Structure

```
src
│
├── assets/
├── components/
├── context/
├── firebase/
├── hooks/
├── pages/
├── services/
├── data/
├── App.jsx
└── main.jsx
```

---

# ⚙️ Setup Instructions

## 1. Clone the repository

```bash
git clone https://github.com/Rishi14k/QuizPlayer.git
```

## 2. Navigate to the project

```bash
cd quiz-player
```

## 3. Install dependencies

```bash
npm install
```

## 4. Create a Firebase project

1. Go to Firebase Console.
2. Create a new Firebase Project.
3. Enable **Cloud Firestore**.
4. Copy your Firebase configuration.
5. Replace the configuration inside:

```
src/firebase/firebase.js
```

## 5. Configure Firestore Rules

During development you may use development rules. For production, configure proper security rules.

## 6. Run the project

```bash
npm run dev
```

The application will start on:

```
http://localhost:5173
```

---

# 📊 Leaderboard

After completing a quiz:

- Enter your name
- Your score is stored in Firebase Firestore
- Top 10 scores for the selected quiz are displayed

---

# ✨ AI Usage

This project was developed with assistance from **ChatGPT**.

### AI was primarily used for:

- UI/UX design ideas and layout improvements
- Styling suggestions for a modern and responsive interface
- Brainstorming component structure
- Assistance while resolving Firebase Firestore setup and configuration issues
- Debugging Firebase-related errors during development
- Guidance for implementing certain quiz features and best practices

### Implemented independently

The following parts of the project were implemented and integrated by me:

- Overall project architecture
- Component creation and rendering logic
- React Context API state management
- Quiz flow implementation
- Progress tracking
- Routing using React Router
- Data handling from the provided JSON file
- Result calculation
- Firebase integration within the application
- Leaderboard implementation and data flow
- Responsive behavior and overall application functionality

AI was used as a development assistant to understand concepts and resolve issues, while the application logic, integration, and implementation were completed by me.

---

# 📸 Features Included

- Responsive Design
- Dark Mode
- Quiz Listing
- Progress Bar
- Result Screen
- Firebase Leaderboard
- Play Again

---

# 📄 License

This project was created as a practical React.js assignment for evaluation purposes.