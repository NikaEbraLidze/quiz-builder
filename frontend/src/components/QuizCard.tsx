import "./styles/QuizCard.scss";
import { DetailsButton, DeleteButton } from "./Buttons";

interface QuizCardProps {
  title: string;
  questionCount: number;
  onDetailsClick: () => void;
  onDeleteClick: () => void;
}

export function QuizCard({
  title,
  questionCount,
  onDetailsClick,
  onDeleteClick,
}: QuizCardProps) {
  return (
    <div className="quiz-card">
      <div className="quiz-card-content">
        <h2>{title}</h2>
        <p>{questionCount} Questions</p>
      </div>
      <div className="quiz-card-buttons">
        <DetailsButton onClick={onDetailsClick} />
        <DeleteButton onClick={onDeleteClick} />
      </div>
    </div>
  );
}
