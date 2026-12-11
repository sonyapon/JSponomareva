import {
  useState,
  useRef,
  useEffect,
  type FormEvent,
  type CSSProperties,
} from "react";
import { Link, Navigate, Route, Routes } from "react-router";

import { credentialsMatch, validateLogin } from "./login";
import type { MessageType } from "./types";

import Button from "./components/Button";
import FlowerBackground from "./components/FlowerBackground";
import TextField from "./components/TextField";
import PasswordField from "./components/PasswordField";
import SocialButtons from "./components/SocialButtons";
import ForgotPasswordPage from "./ForgotPasswordPage";

type Particle = {
  id: number;
  style: CSSProperties;
};

function readSavedLogin() {
  try {
    return localStorage.getItem("savedEmail") ?? "";
  } catch {
    return "";
  }
}

function LoginPage() {
  const [savedLogin] = useState(readSavedLogin);
  const [particles, setParticles] = useState<Particle[]>([]);
  const [remember, setRemember] = useState(Boolean(savedLogin));
  const [login, setLogin] = useState(savedLogin);
  const [password, setPassword] = useState("");

  const [message, setMessage] = useState<{
    text: string;
    type: MessageType;
  } | null>(null);

  const submitButton = useRef<HTMLButtonElement>(null);
  const particleId = useRef(0);
  const fireTimer = useRef<ReturnType<typeof setTimeout> | null>(null);

  useEffect(() => {
    return () => {
      if (fireTimer.current !== null) {
        clearTimeout(fireTimer.current);
      }
    };
  }, []);

  function showError(text: string) {
    setMessage({
      text,
      type: "error",
    });
  }

  function changeRemember(checked: boolean) {
    setRemember(checked);

    if (!checked) {
      try {
        localStorage.removeItem("savedEmail");
      } catch {
        // localStorage может быть недоступен.
      }
    }
  }

  function createFire() {
    if (
      typeof window.matchMedia === "function" &&
      window.matchMedia("(prefers-reduced-motion: reduce)").matches
    ) {
      return;
    }

    const rect = submitButton.current?.getBoundingClientRect();

    if (!rect) return;

    if (fireTimer.current !== null) {
      clearTimeout(fireTimer.current);
    }

    setParticles(
      Array.from({ length: 25 }, () => ({
        id: particleId.current++,
        style: {
          left: rect.left + Math.random() * rect.width,
          top: rect.top,
          "--dx": `${Math.random() * 120 - 60}px`,
          animationDuration: `${1 + Math.random() * 1.2}s`,
        } as CSSProperties,
      })),
    );

    fireTimer.current = setTimeout(() => setParticles([]), 2300);
  }

  function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();

    const cleanLogin = login.trim();
    const error = validateLogin(cleanLogin, password);

    if (error) {
      showError(error.message);

      const field = event.currentTarget.elements.namedItem(
        error.field === "login" ? "email" : "password",
      );

      if (field instanceof HTMLInputElement) {
        field.focus();
      }

      return;
    }

    if (credentialsMatch(cleanLogin, password)) {
      setMessage({
        text: "все верно!",
        type: "success",
      });

      try {
        if (remember) {
          localStorage.setItem("savedEmail", cleanLogin);
        } else {
          localStorage.removeItem("savedEmail");
        }
      } catch {
        // localStorage может быть недоступен.
      }

      createFire();
    } else {
      showError("Неверный логин или пароль");
    }
  }

  return (
    <>
      <main className="main">
        <section className="card outline" aria-labelledby="login-title">
          <h1 className="card-header" id="login-title">
            Вход
          </h1>

          <form id="form-card" onSubmit={handleSubmit}>
            <SocialButtons onError={showError} />

            <div className="divider" aria-hidden="true">
              <span />
              <p>или</p>
              <span />
            </div>

            <div>
              <TextField
                label="Электронная почта или телефон"
                type="text"
                id="email"
                name="email"
                placeholder="Электронная почта или телефон"
                autoComplete="username"
                value={login}
                onChange={(event) => setLogin(event.target.value)}
              />
            </div>

            <PasswordField value={password} onChange={setPassword} />

            <Link className="forgot-password" to="/forgot-password">
              Забыли пароль?
            </Link>

            <label className="checkbox-label" htmlFor="remember">
              <input
                type="checkbox"
                id="remember"
                name="remember"
                checked={remember}
                onChange={(event) => changeRemember(event.target.checked)}
              />
              Запомнить меня
            </label>

            <Button className="submit-button" type="submit" ref={submitButton}>
              Войти
            </Button>

            <p
              id="message"
              role="status"
              aria-live="polite"
              className={message?.type}
            >
              {message?.text}
            </p>
          </form>
        </section>

        <div className="registration" id="registration">
          <p>
            Впервые здесь?{" "}
            <a
              href="#registration"
              onClick={(event) => {
                event.preventDefault();
                showError("Регистрация пока недоступна");
              }}
            >
              Зарегистрироваться
            </a>
          </p>
        </div>
      </main>

      {particles.map(({ id, style }) => (
        <div
          key={id}
          className="fire"
          style={style}
          aria-hidden="true"
          onAnimationEnd={() =>
            setParticles((items) => items.filter((item) => item.id !== id))
          }
        >
          💥
        </div>
      ))}
    </>
  );
}

export default function App() {
  return (
    <>
      <FlowerBackground />
      <header className="header">
        <p>Моя форма авторизации</p>
      </header>

      <Routes>
        <Route path="/" element={<LoginPage />} />
        <Route path="/forgot-password" element={<ForgotPasswordPage />} />
        <Route path="*" element={<Navigate to="/" replace />} />
      </Routes>

      <footer className="footer">
        <p>© 2026 Форма авторизации</p>
      </footer>
    </>
  );
}
