import "./styles/Inputs.scss";

// ==========================
// Input Components
// ==========================

interface TextInputProps {
  value: string;
  placeholder?: string;
  onChange: (e: React.ChangeEvent<HTMLInputElement>) => void;
}

// Main text input
export function TextInput({ value, placeholder, onChange }: TextInputProps) {
  return (
    <input
      className="input-text"
      value={value}
      placeholder={placeholder}
      onChange={onChange}
    />
  );
}

interface SelectInputProps {
  value: string;
  onChange: (value: string) => void;
}

// Dropdown/select input
export function SelectInput({ value, onChange }: SelectInputProps) {
  return (
    <select
      className="input-select"
      value={value}
      onChange={(e) => onChange(e.target.value)}
    >
      <option value="">Choose variant</option>
      <option value="boolean">Boolean</option>
      <option value="input">Input</option>
      <option value="checkbox">Checkbox</option>
    </select>
  );
}
