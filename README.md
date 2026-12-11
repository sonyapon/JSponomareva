# JSponomareva

Учебный проект по курсу «Разработка на JS». Одна форма авторизации реализована тремя способами. На каждом этапе сохранены общий вид формы и основные сценарии входа.

1. [`native/`](native/) - HTML, CSS и JavaScript, валидация полей и запоминание логина
2. [`info/`](info/) - TypeScript, Yarn, Vite, Oxlint, Prettier и юнит-тесты на Vitest 
3. [`framework/`](framework/) - Переиспользуемые компоненты, тесты интерфейса, страница восстановления пароля и SVG-анимация

## Запуск

### Нативная версия

Откройте `native/index.html` в браузере. 

### Версии с TypeScript и React

Для обеих версий нужны Node.js 24 и Corepack. Из корня репозитория перейдите в нужную папку: `cd info` для второго этапа или `cd framework` для React. Затем в терминале с установленным nvm выполните:

```sh
nvm install
nvm use
corepack yarn install --immutable
corepack yarn serve
```

##  Ответы на вопросы задания для каждого этапа лежат в соответствующем файле README

- [Нативная форма](native/README.md) — доступность, Flexbox, адаптивная вёрстка, хранение логина и выбор функций JavaScript.
- [Инфраструктура](info/README.md) — выбор Yarn, TypeScript, Vite, Oxlint, Prettier и Vitest.
- [React](framework/README.md) — компоненты, управление состоянием, тестирование и дополнительные возможности.
