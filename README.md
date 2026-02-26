# Менеджер задач (Task Manager)

Небольшое приложение для управления задачами на React + TypeScript + Redux Toolkit. Поддерживает создание, редактирование, выполнение, фильтрацию и сохранение задач в `localStorage`.

## Возможности
- Добавление, редактирование, выполнение и удаление задач
- Фильтры: Все / Активные / Выполненные
- Очистка выполненных задач
- Счётчики задач (всего/выполнено)
- Сохранение в `localStorage`
- PWA (можно установить как приложение)

## Стек
- React 19 + TypeScript
- Redux Toolkit
- Vite
- PWA (vite-plugin-pwa)

## Быстрый старт

Установка зависимостей:
```bash
npm install
```

Запуск в режиме разработки:
```bash
npm run dev
```

Сборка проекта:
```bash
npm run build
```

Предпросмотр сборки:
```bash
npm run preview
```

## Установка как PWA (iPhone)
1. Открой ссылку в Safari.
2. Нажми «Поделиться» → «На экран Домой».

## Структура проекта
```
src/
  TasksPage.tsx      # основной UI
  tasksSlice.ts      # Redux slice (state + reducers)
  hooks.ts           # типизированные хуки Redux
  store.ts           # настройка store
  index.css          # стили
```