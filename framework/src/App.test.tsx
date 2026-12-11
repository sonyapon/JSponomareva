import { render as renderInDom, screen, cleanup } from "@testing-library/react";
import userEvent from "@testing-library/user-event";
import type { ReactElement } from "react";
import { MemoryRouter } from "react-router";
import { expect, it, beforeEach, afterEach } from "vitest";
import App from "./App";

function render(element: ReactElement) {
  return renderInDom(<MemoryRouter>{element}</MemoryRouter>);
}

beforeEach(() => {
  localStorage.clear();
});

afterEach(() => {
  cleanup();
});

// Проверка отображения страницы
it("показывает заголовок страницы входа", () => {
  render(<App />);

  expect(screen.getByRole("heading", { name: "Вход", level: 1 })).toBeDefined();
});

// Проверка пустого логина
it("показывает ошибку и переводит фокус на пустой логин", async () => {
  const user = userEvent.setup();
  render(<App />);

  await user.click(screen.getByRole("button", { name: "Войти" }));

  expect(screen.getByRole("status").textContent).toBe("пустой логин");

  expect(document.activeElement).toBe(
    screen.getByLabelText("Электронная почта или телефон"),
  );
});

// Проверка пустого пароля
it("показывает ошибку при пустом пароле", async () => {
  const user = userEvent.setup();
  render(<App />);

  await user.type(
    screen.getByLabelText("Электронная почта или телефон"),
    "s@y.ru",
  );

  await user.click(screen.getByRole("button", { name: "Войти" }));

  expect(screen.getByRole("status").textContent).toBe("пустой пароль");

  expect(document.activeElement).toBe(screen.getByLabelText("Пароль"));
});

// Проверка правильного и неправильного пароля
it.each([
  ["87654321", "Неверный логин или пароль", "error"],
  ["12345678", "все верно!", "success"],
])(
  "проверяет введённые данные при отправке через Enter (%s)",
  async (password, text, type) => {
    const user = userEvent.setup();
    render(<App />);

    await user.type(
      screen.getByLabelText("Электронная почта или телефон"),
      "s@y.ru",
    );

    await user.type(screen.getByLabelText("Пароль"), password);
    await user.keyboard("{Enter}");

    const status = screen.getByRole("status");

    expect(status.textContent).toBe(text);
    expect(status.classList.contains(type)).toBe(true);
  },
);

// Проверка формата логина
it("показывает ошибку при неправильном формате логина", async () => {
  const user = userEvent.setup();
  render(<App />);

  await user.type(
    screen.getByLabelText("Электронная почта или телефон"),
    "incorrect",
  );

  await user.type(screen.getByLabelText("Пароль"), "12345678");

  await user.click(screen.getByRole("button", { name: "Войти" }));

  expect(screen.getByRole("status").textContent).toBe("неправильный логин");
});

// Проверка сохранения логина
it("сохраняет логин при включённой галочке", async () => {
  const user = userEvent.setup();
  render(<App />);

  await user.type(
    screen.getByLabelText("Электронная почта или телефон"),
    "s@y.ru",
  );

  await user.type(screen.getByLabelText("Пароль"), "12345678");

  await user.click(screen.getByRole("checkbox", { name: "Запомнить меня" }));

  await user.click(screen.getByRole("button", { name: "Войти" }));

  expect(localStorage.getItem("savedEmail")).toBe("s@y.ru");
  expect(localStorage.length).toBe(1);
});

// Проверка восстановления логина
it("восстанавливает сохранённый логин", () => {
  localStorage.setItem("savedEmail", "s@y.ru");

  render(<App />);

  const login = screen.getByLabelText(
    "Электронная почта или телефон",
  ) as HTMLInputElement;

  const remember = screen.getByRole("checkbox", {
    name: "Запомнить меня",
  }) as HTMLInputElement;

  expect(login.value).toBe("s@y.ru");
  expect(remember.checked).toBe(true);
});

// Проверка удаления сохранённого логина
it("удаляет сохранённый логин сразу после снятия галочки", async () => {
  localStorage.setItem("savedEmail", "s@y.ru");

  const user = userEvent.setup();
  const { unmount } = render(<App />);

  await user.click(screen.getByRole("checkbox", { name: "Запомнить меня" }));

  expect(localStorage.getItem("savedEmail")).toBeNull();
  unmount();
  render(<App />);

  const login = screen.getByLabelText(
    "Электронная почта или телефон",
  ) as HTMLInputElement;
  expect(login.value).toBe("");
});

it("открывает восстановление пароля, принимает запрос и возвращает ко входу", async () => {
  const user = userEvent.setup();
  render(<App />);

  await user.click(screen.getByRole("link", { name: "Забыли пароль?" }));

  const heading = screen.getByRole("heading", {
    name: "Восстановление пароля",
  });
  expect(document.activeElement).toBe(heading);
  const email = screen.getByLabelText<HTMLInputElement>("Электронная почта");
  await user.click(screen.getByRole("button", { name: "Восстановить пароль" }));
  expect(email.validity.valueMissing).toBe(true);
  expect(screen.getByRole("status").textContent).toBe("");

  await user.type(email, "s@y.ru");
  await user.click(screen.getByRole("button", { name: "Восстановить пароль" }));
  expect(screen.getByRole("status").textContent).toBe(
    "Запрос на восстановление принят",
  );

  await user.click(screen.getByRole("link", { name: "Вернуться ко входу" }));
  expect(screen.getByRole("heading", { name: "Вход", level: 1 })).toBeDefined();
});

// Проверка регистрации
it("показывает сообщение при регистрации", async () => {
  const user = userEvent.setup();
  render(<App />);

  await user.click(screen.getByRole("link", { name: "Зарегистрироваться" }));

  expect(screen.getByRole("status").textContent).toBe(
    "Регистрация пока недоступна",
  );
});
