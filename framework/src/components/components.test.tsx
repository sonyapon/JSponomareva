import { render, screen, cleanup, fireEvent } from "@testing-library/react";

import userEvent from "@testing-library/user-event";
import { expect, it, vi, afterEach } from "vitest";

import Button from "./Button";
import TextField from "./TextField";
import PasswordField from "./PasswordField";
import SocialButtons from "./SocialButtons";

afterEach(() => {
  cleanup();
});

// Тест компонента Button
it("Button отображает текст и вызывает обработчик нажатия", async () => {
  const user = userEvent.setup();
  const onClick = vi.fn();

  render(
    <Button type="button" onClick={onClick}>
      Проверка
    </Button>,
  );

  const button = screen.getByRole("button", { name: "Проверка" });

  expect(button.classList.contains("button")).toBe(true);

  await user.click(button);

  expect(onClick).toHaveBeenCalledTimes(1);
});

// Тест компонента TextField
it("TextField позволяет вводить текст", async () => {
  const user = userEvent.setup();

  render(<TextField id="test-login" label="Логин" type="text" />);

  const input = screen.getByLabelText("Логин") as HTMLInputElement;

  await user.type(input, "test@example.com");

  expect(input.value).toBe("test@example.com");
});

// Тест компонента PasswordField
it("PasswordField показывает и скрывает пароль", async () => {
  const user = userEvent.setup();

  render(<PasswordField value="12345678" onChange={vi.fn()} />);

  const password = screen.getByLabelText("Пароль") as HTMLInputElement;

  expect(password.type).toBe("password");

  await user.click(screen.getByRole("button", { name: "Показать" }));

  expect(password.type).toBe("text");

  await user.click(screen.getByRole("button", { name: "Скрыть" }));

  expect(password.type).toBe("password");
});

// Проверка передачи пароля в родительский компонент
it("PasswordField передаёт новое значение через onChange", () => {
  const onChange = vi.fn();

  render(<PasswordField value="" onChange={onChange} />);

  fireEvent.change(screen.getByLabelText("Пароль"), {
    target: { value: "12345678" },
  });

  expect(onChange).toHaveBeenCalledWith("12345678");
});

// Тест компонента SocialButtons
it("SocialButtons отображает две кнопки", () => {
  render(<SocialButtons onError={vi.fn()} />);

  expect(screen.getByRole("button", { name: "Войти через Max" })).toBeDefined();

  expect(screen.getByRole("button", { name: "Войти через ВШЭ" })).toBeDefined();
});

// Проверка кнопки ВШЭ
it("SocialButtons вызывает обработчик ошибки при входе через ВШЭ", async () => {
  const user = userEvent.setup();
  const onError = vi.fn();

  render(<SocialButtons onError={onError} />);

  await user.click(screen.getByRole("button", { name: "Войти через ВШЭ" }));

  expect(onError).toHaveBeenCalledWith("Вход через ВШЭ пока недоступен");
});

// Проверка убегающей кнопки Max
it("кнопка Max меняет положение при наведении", () => {
  render(<SocialButtons onError={vi.fn()} />);

  const button = screen.getByRole("button", { name: "Войти через Max" });

  fireEvent.mouseEnter(button);

  expect(button.style.position).toBe("fixed");
  expect(button.style.left).not.toBe("");
  expect(button.style.top).not.toBe("");
});
