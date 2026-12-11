import { useState, type CSSProperties, type MouseEvent } from "react";
import Button from "./Button";

type SocialButtonsProps = {
  onError: (text: string) => void;
};

export default function SocialButtons({ onError }: SocialButtonsProps) {
  const [maxPosition, setMaxPosition] = useState<CSSProperties>();

  function runAway(event: MouseEvent<HTMLButtonElement>) {
    const { width, height } = event.currentTarget.getBoundingClientRect();

    setMaxPosition({
      position: "fixed",
      width,
      height,
      zIndex: 2,
      left: Math.random() * Math.max(0, window.innerWidth - width),
      top: Math.random() * Math.max(0, window.innerHeight - height),
    });
  }

  return (
    <div
      className="social-buttons"
      role="group"
      aria-label="Вход через другие сервисы"
    >
      <Button
        className="social-button"
        type="button"
        id="btn-max"
        style={maxPosition}
        onMouseEnter={runAway}
        onClick={() => onError("Вход через Max пока недоступен")}
      >
        Войти через Max
      </Button>

      <Button
        className="social-button"
        type="button"
        id="btn-hse"
        onClick={() => onError("Вход через ВШЭ пока недоступен")}
      >
        Войти через ВШЭ
      </Button>
    </div>
  );
}
