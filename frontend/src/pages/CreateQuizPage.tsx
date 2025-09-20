import "./styles/CreateQuizPage.scss";
import { useState } from "react";
import { useNavigate } from "react-router-dom";
import axios from "axios";
import { HeadingContent } from "../components/HeadingContent";
import { EnterQuizName, EnterQuestionType } from "../components/InputLabel";
import { AddQuestionButton, CreateQuiz } from "../components/Buttons";
import type { QuestionData, CheckboxOption } from "../components/QuestionInput";
import { QuestionInput } from "../components/QuestionInput";

////////////// Validation ////////////
type Question = {
  id: number;
  type: "input" | "checkbox" | "boolean";
  text: string;
  options?: string[];
};

type Quiz = {
  name: string;
  questions: Question[];
};

function validateQuiz(quiz: Quiz): boolean {
  if (!quiz.name.trim() || quiz.questions.length < 1) {
    alert(
      "You cannot create a quiz until you add a name and at least one question."
    );
    return false;
  }

  for (let i = 0; i < quiz.questions.length; i++) {
    const q = quiz.questions[i];
    const index = i + 1;

    if (!q.text.trim()) {
      alert(`Question ${index} is missing the text. Please fill it in.`);
      return false;
    }

    if (q.type === "input" && !q.text.trim()) {
      alert(
        `Question ${index} (Input type) is missing text. Please fill it in.`
      );
      return false;
    }

    if (
      q.type === "checkbox" &&
      (!q.options ||
        q.options.length === 0 ||
        q.options.some((opt) => !opt.trim()))
    ) {
      alert(
        `Question ${index} (Checkbox type) is missing options. Please add them.`
      );
      return false;
    }
  }

  return true;
}
////////////// Validation ////////////

// Backend request types
export type QuestionRequest = {
  questionText: string;
  type: "boolean" | "input" | "checkbox";
  booleanAnswer: boolean | null;
  textAnswer: string | null;
  checkboxCorrectAnswers: string[];
  checkboxOptions: CheckboxOption[];
};

export type QuizRequest = {
  quizName: string;
  questions: QuestionRequest[];
};

export function CreateQuizPage() {
  const navigate = useNavigate();

  const [quizName, setQuizName] = useState<string>("");
  const [questions, setQuestions] = useState<QuestionData[]>([]);
  const [newQuestionType, setNewQuestionType] = useState<string>("");

  // Quiz name change
  const handleQuizNameChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    setQuizName(e.target.value);
  };

  // Add new question
  const handleAddQuestion = () => {
    if (newQuestionType === "") {
      alert("Please select a question type first.");
      return;
    }

    const newQuestion: QuestionData = {
      id: Date.now().toString(),
      type: newQuestionType as "boolean" | "input" | "checkbox",
      questionText: "",
    };

    if (newQuestion.type === "checkbox") {
      newQuestion.checkboxOptions = [{ id: Date.now().toString(), text: "" }];
    }

    setQuestions([...questions, newQuestion]);
    setNewQuestionType("");
  };

  // Update question
  const handleUpdateQuestion = (updatedQuestion: QuestionData) => {
    setQuestions(
      questions.map((q) => (q.id === updatedQuestion.id ? updatedQuestion : q))
    );
  };

  // Delete question
  const handleDeleteQuestion = (questionId: string) => {
    setQuestions(questions.filter((q) => q.id !== questionId));
  };

  // Create quiz
  const handleCreateQuiz = async () => {
    // Prepare backend request
    const quizForBackend: QuizRequest = {
      quizName,
      questions: questions.map((q) => ({
        questionText: q.questionText,
        type: q.type,
        booleanAnswer: q.booleanAnswer ?? null,
        textAnswer: q.textAnswer ?? null,
        checkboxCorrectAnswers: q.checkboxCorrectAnswers ?? [],
        checkboxOptions: q.checkboxOptions ?? [],
      })),
    };

    // Prepare validation
    const quizForValidation: Quiz = {
      name: quizForBackend.quizName,
      questions: quizForBackend.questions.map((q, index) => ({
        id: index + 1,
        type: q.type,
        text: q.questionText,
        options:
          q.type === "checkbox"
            ? q.checkboxOptions.map((opt) => opt.text)
            : undefined,
      })),
    };

    if (!validateQuiz(quizForValidation)) return;

    try {
      const response = await axios.post(
        "http://localhost:5000/api/quizzes",
        quizForBackend
      );
      console.log(response.data.message, response.data.success);
      alert("Quiz created successfully!");
      navigate("/quizzes");
    } catch (err) {
      console.error("Error creating quiz:", err);
      alert("Error creating quiz. Check console for details.");
    }
  };

  return (
    <div className="create-quiz-page">
      <HeadingContent
        heading="Create Quiz"
        paragraph="Enter a quiz name and add questions below."
      />

      <div className="form-container">
        <EnterQuizName value={quizName} onChange={handleQuizNameChange} />

        <div className="create-quiz-button-container">
          <CreateQuiz onClick={handleCreateQuiz} />
        </div>

        <div className="questions-list">
          {questions.map((question) => (
            <QuestionInput
              key={question.id}
              question={question}
              onUpdate={handleUpdateQuestion}
              onDelete={handleDeleteQuestion}
            />
          ))}
        </div>

        <div className="add-question-section">
          <EnterQuestionType
            value={newQuestionType}
            onChange={setNewQuestionType}
          />
          <AddQuestionButton onClick={handleAddQuestion} />
        </div>
      </div>
    </div>
  );
}
