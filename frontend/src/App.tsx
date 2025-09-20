import { Routes, Route, Navigate } from "react-router-dom";
import { Quizzes } from "./pages/Quizzes";
import { CreateQuizPage } from "./pages/CreateQuizPage";
import { QuizDetailsPage } from "./pages/QuizDetailsPage";

function App() {
  return (
    <Routes>
      {/* All Quizzes page */}
      <Route path="/quizzes" element={<Quizzes />} />

      {/* Create Quiz page */}
      <Route path="/create" element={<CreateQuizPage />} />

      {/* Quiz Details page */}
      <Route path="/quizzes/:id" element={<QuizDetailsPage />} />

      {/* Root redirect */}
      <Route path="/" element={<Navigate to="/quizzes" replace />} />

      {/* Catch-all: redirect to /quizzes */}
      <Route path="*" element={<Navigate to="/quizzes" replace />} />
    </Routes>
  );
}

export default App;
