import "./styles/QuizDetailsPage.scss";
import { useEffect, useState } from "react";
import { useParams } from "react-router-dom";
import { useNavigate } from "react-router-dom";
import axios from "axios";
import { HeadingContent } from "../components/HeadingContent";
import { QuestionView } from "../components/QuestionView";
import type { QuestionData } from "../components/QuestionInput";
import { BackToQuizzes, DeleteQuiz } from "../components/Buttons";

interface QuizDetails {
  quizName: string;
  questions: QuestionData[];
}

export function QuizDetailsPage() {
  const navigate = useNavigate();
  const { id } = useParams();
  const [quizDetails, setQuizDetails] = useState<QuizDetails | null>(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    async function fetchQuiz() {
      try {
        const response = await axios.get(
          `http://localhost:5000/api/quizzes/${id}`
        );

        // get information
        const quizData = response.data.data;

        // transform format
        const transformedQuiz: QuizDetails = {
          quizName: quizData.name,
          questions: quizData.questions.map((q: any) => ({
            id: q.id,
            questionText: q.text,
            type: q.type,
            booleanAnswer: q.boolean_answer,
            textAnswer: q.text_answer,
            checkboxOptions: q.options
              ? q.options.map((opt: any) => ({
                  id: opt.id,
                  text: opt.text,
                }))
              : [],
            checkboxCorrectAnswers: q.checkbox_correct_answers || [],
          })),
        };

        setQuizDetails(transformedQuiz);
      } catch (error) {
        console.error("Error fetching quiz:", error);
      } finally {
        setLoading(false);
      }
    }

    if (id) {
      fetchQuiz();
    }
  }, [id]);

  function handleBackToQuizzes() {
    navigate("/quizzes");
  }

  async function handleDeleteQuiz() {
    if (!window.confirm("Are you sure you want to delete this quiz?")) return;

    try {
      await axios.delete(`http://localhost:5000/api/quizzes/${id}`);
      // Delete from local state
      alert(`Quiz with id ${id} deleted successfully.`);
      navigate("/quizzes");
    } catch (error) {
      console.error("Error deleting quiz:", error);
      alert("Failed to delete quiz. Check console for details.");
    }
  }

  if (loading) {
    return <p className="loading-message">Loading quiz details...</p>;
  }

  if (!quizDetails) {
    return <p className="error-message">Quiz not found.</p>;
  }

  return (
    <div className="quiz-details-page">
      <HeadingContent
        heading={quizDetails.quizName}
        paragraph={`Quiz ID: ${id}`}
      />

      <div className="questions-list">
        {quizDetails.questions.length > 0 ? (
          quizDetails.questions.map((question) => (
            <QuestionView key={question.id} question={question} />
          ))
        ) : (
          <p>No questions available for this quiz.</p>
        )}
      </div>

      <div className="quiz-details-btns">
        <BackToQuizzes onClick={handleBackToQuizzes} />
        <DeleteQuiz onClick={handleDeleteQuiz} />
      </div>
    </div>
  );
}
