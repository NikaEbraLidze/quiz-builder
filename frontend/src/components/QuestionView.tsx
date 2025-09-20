import "./styles/QuestionView.scss";
import { LabeledField } from "./InputLabel";

import type { QuestionData } from "./QuestionInput";

interface QuestionViewProps {
  question: QuestionData;
}

export function QuestionView({ question }: QuestionViewProps) {
  return (
    <div className="question-view-container">
      <div className="question-header">
        <p className="question-text">{question.questionText}</p>
      </div>

      {question.type === "boolean" && (
        <LabeledField label="Correct Answer">
          <p className="answer-boolean">
            {question.booleanAnswer === true ? "True ✅" : "False ❌"}
          </p>
        </LabeledField>
      )}

      {question.type === "text" && (
        <LabeledField label="Correct Answer">
          <p className="answer-text">{question.textAnswer || "—"}</p>
        </LabeledField>
      )}

      {question.type === "checkbox" && (
        <LabeledField label="Answer Options">
          <div className="checkbox-options-container">
            {question.checkboxOptions?.map((option) => {
              const isCorrect = question.checkboxCorrectAnswers?.includes(
                option.id
              );
              return (
                <div key={option.id} className="checkbox-option">
                  <input type="checkbox" checked={isCorrect} readOnly />
                  <p className="option-text">{option.text || "—"}</p>
                </div>
              );
            })}
          </div>
        </LabeledField>
      )}
    </div>
  );
}
