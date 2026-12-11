import { credentialsMatch, validateLogin } from "./login.ts";
import type { MessageType } from "./types.ts";

function getElement<T extends HTMLElement>(selector: string): T {
  const element = document.querySelector<T>(selector);
  if (element === null) {
    throw new Error("Не найден элемент " + selector);
  }
  return element;
}

const formCard = getElement<HTMLFormElement>("#form-card");
const btnMax = getElement<HTMLButtonElement>("#btn-max");
const btnHse = getElement<HTMLButtonElement>("#btn-hse");
const email = getElement<HTMLInputElement>("#email");
const password = getElement<HTMLInputElement>("#password");
const showPassword = getElement<HTMLButtonElement>("#show-password");
const remember = getElement<HTMLInputElement>("#remember");
const message = getElement<HTMLParagraphElement>("#message");
const submitButton = getElement<HTMLButtonElement>(".submit-button");
const savedEmail = localStorage.getItem("savedEmail");

if (savedEmail !== null) {
  email.value = savedEmail;
  remember.checked = true;
}

showPassword.addEventListener("click", function () {
  if (password.type === "password") {
    password.type = "text";
    showPassword.textContent = "Скрыть";
    showPassword.setAttribute("aria-pressed", "true");
  } else {
    password.type = "password";
    showPassword.textContent = "Показать";
    showPassword.setAttribute("aria-pressed", "false");
  }
});

function handleSubmit(event: SubmitEvent): void {
  event.preventDefault();

  const login = email.value.trim();
  const pass = password.value;
  const error = validateLogin(login, pass);
  if (error !== null) {
    changeColor(error.message, "error");
    const invalidField = error.field === "login" ? email : password;
    invalidField.focus();
    return;
  }

  if (credentialsMatch(login, pass)) {
    changeColor("все верно!", "success");
    createFire();
    if (remember.checked) {
      localStorage.setItem("savedEmail", login);
    }
  } else {
    changeColor("Неверный логин или пароль", "error");
  }
}

const changeColor = (text: string, type: MessageType): void => {
  message.textContent = text;
  message.className = type;
};

formCard.addEventListener("submit", handleSubmit);
remember.addEventListener("change", () => {
  if (!remember.checked) {
    localStorage.removeItem("savedEmail");
  }
});

function runAway(): void {
  btnMax.style.width = btnHse.offsetWidth + "px";
  btnMax.classList.add("is-running");

  const maxX = window.innerWidth - btnMax.offsetWidth;
  const maxY = window.innerHeight - btnMax.offsetHeight;
  const x = Math.random() * maxX;
  const y = Math.random() * maxY;

  btnMax.style.left = x + "px";
  btnMax.style.top = y + "px";
}
btnMax.addEventListener("mouseenter", runAway);
btnMax.addEventListener("click", () =>
  changeColor("Вход через Max пока недоступен", "error"),
);
btnHse.addEventListener("click", () =>
  changeColor("Вход через ВШЭ пока недоступен", "error"),
);

function createFire(): void {
  const rect = submitButton.getBoundingClientRect();

  for (let i = 0; i < 25; i++) {
    const fire = document.createElement("div");
    fire.className = "fire";
    fire.textContent = "💥";
    fire.setAttribute("aria-hidden", "true");

    fire.style.left = rect.left + Math.random() * rect.width + "px";
    fire.style.top = rect.top + "px";
    fire.style.setProperty("--dx", Math.random() * 120 - 60 + "px");
    fire.style.animationDuration = 1 + Math.random() * 1.2 + "s";
    fire.addEventListener("animationend", () => fire.remove());

    document.body.append(fire);
  }
}
