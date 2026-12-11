import { useState } from "react";
import TextField from "./TextField";

type PasswordFieldProps = {
  value: string;
  onChange: (value: string) => void;
};

export default function PasswordField({ value, onChange }: PasswordFieldProps) {
  const [passwordVisible, setPasswordVisible] = useState(false);

  return (
    <div className="password-group">
      <TextField
        label="Пароль"
        type={passwordVisible ? "text" : "password"}
        id="password"
        name="password"
        placeholder="Пароль"
        autoComplete="current-password"
        value={value}
        onChange={(event) => onChange(event.target.value)}
      />
      <button
        className="show-password"
        type="button"
        id="show-password"
        aria-controls="password"
        aria-pressed={passwordVisible}
        onClick={() => setPasswordVisible((visible) => !visible)}
      >
        {passwordVisible ? "Скрыть" : "Показать"}
      </button>
    </div>
  );
}
