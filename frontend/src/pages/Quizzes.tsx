import { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";
import axios from "axios";
import { HeadingContent } from "../components/HeadingContent";
import { CTACreateNewQuizButton } from "../components/Buttons";
import { QuizCard } from "../components/QuizCard";
import "./styles/Quizzes.scss";

interface Quiz {
  id: number;
  name: string;
  question_count: string;
}

export function Quizzes() {
  const navigate = useNavigate();
  const [quizzes, setQuizzes] = useState<Quiz[]>([]);
  const [loading, setLoading] = useState(true);

  // Fetch quizzes from backend
  useEffect(() => {
    async function fetchQuizzes() {
      try {
        const response = await axios.get("http://localhost:5000/api/quizzes");
        if (response.data.success) {
          setQuizzes(response.data.data);
        } else {
          console.error("Failed to load quizzes");
        }
      } catch (error) {
        console.error("Error fetching quizzes:", error);
      } finally {
        setLoading(false);
      }
    }

    fetchQuizzes();
  }, []);

  // Navigate to quiz details page
  const handleDetailsClick = (id: number) => {
    navigate(`/quizzes/${id}`);
  };

  // Delete quiz from backend
  const handleDeleteClick = async (id: number) => {
    if (!window.confirm("Are you sure you want to delete this quiz?")) return;

    try {
      await axios.delete(`http://localhost:5000/api/quizzes/${id}`);
      // Delete from local state
      setQuizzes((prev) => prev.filter((quiz) => quiz.id !== id));
      alert(`Quiz with id ${id} deleted successfully.`);
    } catch (error) {
      console.error("Error deleting quiz:", error);
      alert("Failed to delete quiz. Check console for details.");
    }
  };

  return (
    <div className="quizzes-page">
      <div className="quizzes-heading">
        <HeadingContent
          heading="The Quiz Builder"
          paragraph="Here you can see all quizzes, create new ones, and manage existing ones."
        />
        <CTACreateNewQuizButton />
      </div>

      {loading ? (
        <p className="loading-message">Loading quizzes...</p>
      ) : quizzes.length === 0 ? (
        <p className="no-quizzes-message">
          No quizzes have been created yet. Click the button above to create
          one.
        </p>
      ) : (
        <div className="quiz-page-cards">
          {quizzes.map((quiz) => (
            <QuizCard
              key={quiz.id}
              title={quiz.name}
              questionCount={Number(quiz.question_count)}
              onDetailsClick={() => handleDetailsClick(quiz.id)}
              onDeleteClick={() => handleDeleteClick(quiz.id)}
            />
          ))}
        </div>
      )}
    </div>
  );
}
