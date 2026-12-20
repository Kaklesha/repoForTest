# Runs (Runforge) — Frontend

Небольшое React + TypeScript приложение (Vite) со страницей списка запусков (Runs): фильтры, детали запуска в модалке, mock API, FSD-структура и тесты на Vitest.

[ДЕПЛОЕННЫЙ проект на гитхабе тут !!!](https://kaklesha.github.io/repoForTest/)

## Требования

- **Node.js**: 20+ (рекомендуется актуальная LTS)
- **npm**: 10+ (идёт вместе с Node.js)

Проверка версий:

```powershell
node -v
npm -v
```
# Для проверки работы
## Установка

Из папки проекта:

```powershell
cd front
npm install
```

## Запуск проекта

```powershell
npm run dev
```

После запуска Vite выведет локальный URL (обычно `http://localhost:5173`). Откройте его в браузере.

## Сборка и предпросмотр production-сборки

Сборка (typecheck + Vite build):

```powershell
npm run build
```

Локальный просмотр собранной версии:

```powershell
npm run preview
```

## Тесты и проверка качества

Запуск тестов:

```powershell
npm run test
```

Тесты в watch-режиме:

```powershell
npm run test:watch
```

Покрытие:

```powershell
npm run test:coverage
```

Линт:

```powershell
npm run lint
```

## Полезные файлы

- `src/` — исходный код (FSD: `app/`, `pages/`, `widgets/`, `features/`, `entities/`, `shared/`)
- `src/entities/run/api/runsApi.ts` — mock-данные запусков
- `AI_LOG.md` — лог работы/правок по проекту
- `screenshotsForDOCS/` — скриншоты для документации

## Примечание для Windows PowerShell

Если `npm` блокируется политикой выполнения скриптов (`npm.ps1 cannot be loaded`), используйте:

```powershell
npm.cmd install
npm.cmd run dev
```

(или запускайте команды через `cmd`).
