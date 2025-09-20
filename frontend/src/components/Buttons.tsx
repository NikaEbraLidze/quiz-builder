import "./styles/Buttons.scss";
import { Link } from "react-router-dom";
import EyeIcon from "../assets/eye.svg";
import TrashIcon from "../assets/trash.svg";

// ==========================
// Button Components
// ==========================

// CTA button
export function CTACreateNewQuizButton() {
  return (
    <Link to="/create" className="btn-create-quiz">
      + Create a new quiz
    </Link>
  );
}

// Button to go to quiz details
interface DetailsButtonProps {
  onClick: () => void;
}
export function DetailsButton({ onClick }: DetailsButtonProps) {
  return (
    <button onClick={onClick} className="btn-details">
      <img src={EyeIcon} alt="Go to details icon" />
      Go to details
    </button>
  );
}

// Button to delete a quiz
interface DeleteButtonProps {
  onClick: () => void;
}
export function DeleteButton({ onClick }: DeleteButtonProps) {
  return (
    <button onClick={onClick} className="btn-delete">
      <img src={TrashIcon} alt="Delete quiz icon" />
    </button>
  );
}

// Button to add a new question
interface AddQuestionButtonProps {
  onClick: () => void;
}
export function AddQuestionButton({ onClick }: AddQuestionButtonProps) {
  return (
    <button onClick={onClick} className="btn-add-question">
      + Add Question
    </button>
  );
}

// Button to create quiz
interface CreateQuizProps {
  onClick: () => void;
}
export function CreateQuiz({ onClick }: CreateQuizProps) {
  return (
    <button onClick={onClick} className="btn-create-quiz">
      Create
    </button>
  );
}

// Button to add a new answer option for checkbox question
interface AddAnswerButtonProps {
  onClick: () => void;
}
export function AddAnswerButton({ onClick }: AddAnswerButtonProps) {
  return (
    <button onClick={onClick} className="btn-add-answer">
      +
    </button>
  );
}

// Reusable True/False button
interface BoolButtonProps {
  variant: "true" | "false";
  onClick?: () => void;
}
export function BoolButton({ variant, onClick }: BoolButtonProps) {
  return (
    <button
      className={`btn-bool ${variant === "true" ? "btn-true" : "btn-false"}`}
      onClick={onClick}
    >
      {variant === "true" ? "True" : "False"}
    </button>
  );
}

// Button to back to quizzes
interface BackToQuizzesProps {
  onClick: () => void;
}
export function BackToQuizzes({ onClick }: BackToQuizzesProps) {
  return (
    <button onClick={onClick} className="back-to-quizzes">
      Back To Quizzes
    </button>
  );
}

// Button to back to quizzes
interface DeleteQuizProps {
  onClick: () => void;
}
export function DeleteQuiz({ onClick }: DeleteQuizProps) {
  return (
    <button onClick={onClick} className="delete-quiz">
      Delete Quiz
    </button>
  );
}
