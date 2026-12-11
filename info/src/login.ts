import type { LoginData } from "./types.ts";

type ValidationError = {
  field: "login" | "password";
  message: string;
};

const correctData: LoginData = {
  email: "s@y.ru",
  phone: "+70000000000",
  password: "12345678",
};

export function validateLogin(
  login: string,
  password: string,
): ValidationError | null {
  if (login === "") {
    return { field: "login", message: "пустой логин" };
  }

  if (password.trim() === "") {
    return { field: "password", message: "пустой пароль" };
  }

  const isEmail = login.includes("@") && login.includes(".");
  const isPhone = login.startsWith("+") || login.startsWith("8");
  if (!isEmail && !isPhone) {
    return { field: "login", message: "неправильный логин" };
  }

  if (password.length > 40) {
    return {
      field: "password",
      message: "пароль должен содержать максимум 40 символов",
    };
  }

  if (password.length < 8) {
    return {
      field: "password",
      message: "пароль должен содержать минимум 8 символов",
    };
  }

  return null;
}

export function credentialsMatch(login: string, password: string): boolean {
  const matchesLogin =
    login === correctData.email || login === correctData.phone;
  return matchesLogin && password === correctData.password;
}
