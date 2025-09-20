import "./styles/InputLabel.scss";
import { TextInput, SelectInput } from "./Inputs";

interface LabeledFieldProps {
  label: string;
  children: React.ReactNode;
}

// Generic wrapper for any labeled input/select
export function LabeledField({ label, children }: LabeledFieldProps) {
  return (
    <div className="input-label-content">
      <p>{label}</p>
      {children}
    </div>
  );
}

// === Now use it to create quiz form fields ===

// Enter quiz name input
interface EnterQuizNameProps {
  value: string;
  onChange: (e: React.ChangeEvent<HTMLInputElement>) => void;
}

export function EnterQuizName({ value, onChange }: EnterQuizNameProps) {
  return (
    <LabeledField label="Enter a quiz name">
      <TextInput
        value={value}
        onChange={onChange}
        placeholder="Eg: Programming Quiz"
      />
    </LabeledField>
  );
}

// Enter question text input
export function EnterQuestionText({ value, onChange }: EnterQuizNameProps) {
  return (
    <LabeledField label="Question Text">
      <TextInput
        value={value}
        onChange={onChange}
        placeholder="Eg: Is JavaScript a programming language?"
      />
    </LabeledField>
  );
}

// Select question type dropdown
interface EnterQuestionTypeProps {
  value: string;
  onChange: (value: string) => void;
}

export function EnterQuestionType({ value, onChange }: EnterQuestionTypeProps) {
  return (
    <LabeledField label="Question Type">
      <SelectInput value={value} onChange={onChange} />
    </LabeledField>
  );
}
