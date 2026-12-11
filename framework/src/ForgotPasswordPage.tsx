import { useEffect, useRef, useState, type SubmitEvent } from "react";
import { Link } from "react-router";
import Button from "./components/Button";
import TextField from "./components/TextField";

export default function ForgotPasswordPage() {
  const [submitted, setSubmitted] = useState(false);
  const heading = useRef<HTMLHeadingElement>(null);

  useEffect(() => {
    heading.current?.focus();
  }, []);

  function handleSubmit(event: SubmitEvent<HTMLFormElement>) {
    event.preventDefault();
    setSubmitted(true);
  }

  return (
    <main className="main">
      <section className="card outline" aria-labelledby="recovery-title">
        <h1
          className="card-header"
          id="recovery-title"
          ref={heading}
          tabIndex={-1}
        >
          Восстановление пароля
        </h1>
        <p>
          Введите электронную почту. В учебной версии письма не отправляются.
        </p>
        <form id="form-card" onSubmit={handleSubmit}>
          <TextField
            id="recovery-email"
            name="email"
            label="Электронная почта"
            placeholder="Электронная почта"
            type="email"
            autoComplete="email"
            required
            onChange={() => setSubmitted(false)}
          />
          <Button className="submit-button" type="submit">
            Восстановить пароль
          </Button>
          <p
            id="message"
            role="status"
            className={submitted ? "success" : undefined}
          >
            {submitted && "Запрос на восстановление принят"}
          </p>
          <Link className="forgot-password" to="/">
            Вернуться ко входу
          </Link>
        </form>
      </section>
    </main>
  );
}
