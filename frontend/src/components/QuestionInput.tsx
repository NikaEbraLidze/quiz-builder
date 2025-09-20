import "./styles/QuestionInput.scss";
import { AddAnswerButton, BoolButton, DeleteButton } from "./Buttons";
import { EnterQuestionText, LabeledField } from "./InputLabel";
import { TextInput } from "./Inputs";

// Interfaces for question data
export interface CheckboxOption {
  id: string;
  text: string;
}

export interface QuestionData {
  id: string;
  type: "boolean" | "input" | "checkbox"; // Changed from "text" to "input"
  questionText: string;
  booleanAnswer?: boolean | null;
  textAnswer?: string; // This will store the correct answer for input questions
  checkboxOptions?: CheckboxOption[];
  checkboxCorrectAnswers?: string[];
}

interface QuestionInputProps {
  question: QuestionData;
  onUpdate: (updatedQuestion: QuestionData) => void;
  onDelete: (questionId: string) => void;
}

export function QuestionInput({
  question,
  onUpdate,
  onDelete,
}: QuestionInputProps) {
  // Handle text input changes
  const handleTextChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    onUpdate({
      ...question,
      questionText: e.target.value,
    });
  };

  // Handle boolean answer change
  const handleBoolChange = (value: boolean) => {
    onUpdate({
      ...question,
      booleanAnswer: value,
    });
  };

  // Handle text answer change
  const handleTextAnswerChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    onUpdate({
      ...question,
      textAnswer: e.target.value,
    });
  };

  // Handle checkbox option text change
  const handleCheckboxOptionChange = (
    optionId: string,
    e: React.ChangeEvent<HTMLInputElement>
  ) => {
    const updatedOptions = question.checkboxOptions?.map((opt) =>
      opt.id === optionId ? { ...opt, text: e.target.value } : opt
    );
    onUpdate({
      ...question,
      checkboxOptions: updatedOptions,
    });
  };

  // Add new checkbox option
  const handleAddOption = () => {
    const newOption = {
      id: Date.now().toString(),
      text: "",
    };
    onUpdate({
      ...question,
      checkboxOptions: [...(question.checkboxOptions || []), newOption],
    });
  };

  // Delete checkbox option
  const handleDeleteOption = (optionId: string) => {
    const updatedOptions = question.checkboxOptions?.filter(
      (opt) => opt.id !== optionId
    );
    onUpdate({
      ...question,
      checkboxOptions: updatedOptions,
    });
  };

  const handleDeleteQuestion = () => {
    onDelete(question.id);
  };

  return (
    <div className="question-input-container">
      <div className="question-header">
        <EnterQuestionText
          value={question.questionText}
          onChange={handleTextChange}
        />
        <DeleteButton onClick={handleDeleteQuestion} />
      </div>

      {question.type === "boolean" && (
        <LabeledField label="Correct Answer">
          <div className="boolean-buttons">
            <BoolButton variant="true" onClick={() => handleBoolChange(true)} />
            <BoolButton
              variant="false"
              onClick={() => handleBoolChange(false)}
            />
          </div>
        </LabeledField>
      )}

      {/* Corrected logic: Use "input" and display the text answer field */}
      {question.type === "input" && (
        <LabeledField label="Correct Answer">
          <TextInput
            value={question.textAnswer || ""}
            onChange={handleTextAnswerChange}
            placeholder="Enter the correct answer"
          />
        </LabeledField>
      )}

      {question.type === "checkbox" && (
        <LabeledField label="Answer Options">
          <div className="checkbox-options-container">
            {question.checkboxOptions?.map((option) => (
              <div key={option.id} className="checkbox-option">
                {/* Checkbox for selecting correct answer */}
                <input
                  type="checkbox"
                  checked={
                    question.checkboxCorrectAnswers?.includes(option.id) ||
                    false
                  }
                  onChange={(e) => {
                    const prevCorrectAnswers =
                      question.checkboxCorrectAnswers ?? [];
                    let updatedCorrectAnswers: string[];

                    if (e.target.checked) {
                      updatedCorrectAnswers = [
                        ...new Set([...prevCorrectAnswers, option.id]),
                      ];
                    } else {
                      updatedCorrectAnswers = prevCorrectAnswers.filter(
                        (id) => id !== option.id
                      );
                    }

                    onUpdate({
                      ...question,
                      checkboxCorrectAnswers: updatedCorrectAnswers,
                    });
                  }}
                />
                <TextInput
                  value={option.text}
                  onChange={(e) => handleCheckboxOptionChange(option.id, e)}
                  placeholder="Enter option text"
                />
                <DeleteButton onClick={() => handleDeleteOption(option.id)} />
              </div>
            ))}
            <AddAnswerButton onClick={handleAddOption} />
          </div>
        </LabeledField>
      )}
    </div>
  );
}
