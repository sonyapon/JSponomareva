import { describe, expect, it } from "vitest";
import { credentialsMatch, validateLogin } from "./login.ts";

describe("Проверка полей", () => {
  it("отмечает пустой логин", () => {
    expect(validateLogin("", "12345678")).toMatchObject({ field: "login" });
  });

  it("считает пароль из пробелов пустым", () => {
    expect(validateLogin("s@y.ru", "   ")).toEqual({
      field: "password",
      message: "пустой пароль",
    });
  });

  it.each(["example.com", "name@example", "70000000000"])(
    "отклоняет логин с неверным форматом: %s",
    (login) => {
      expect(validateLogin(login, "12345678")).toMatchObject({
        field: "login",
      });
    },
  );

  it.each(["s@y.ru", "+70000000000", "80000000000"])(
    "принимает формат логина: %s",
    (login) => {
      expect(validateLogin(login, "12345678")).toBeNull();
    },
  );

  it.each([8, 40])("принимает пароль из %i символов", (length) => {
    expect(validateLogin("s@y.ru", "x".repeat(length))).toBeNull();
  });

  it.each([7, 41])("отклоняет пароль из %i символов", (length) => {
    expect(validateLogin("s@y.ru", "x".repeat(length))).toMatchObject({
      field: "password",
    });
  });
});

describe("Проверка учебных данных", () => {
  it.each(["s@y.ru", "+70000000000"])("разрешает вход для %s", (login) => {
    expect(credentialsMatch(login, "12345678")).toBe(true);
  });

  it("отклоняет незнакомый логин даже с правильным паролем", () => {
    expect(credentialsMatch("other@y.ru", "12345678")).toBe(false);
  });

  it("отклоняет неправильный пароль", () => {
    expect(credentialsMatch("s@y.ru", "12345679")).toBe(false);
  });

  it("учитывает пробелы в пароле при сравнении", () => {
    expect(credentialsMatch("s@y.ru", "12345678 ")).toBe(false);
  });
});
