# React.js Learning Projects

Seven small apps I built while learning React. Each one focuses on a single concept, from `useState` and custom hooks to the Context API, Redux Toolkit, and a full blog with auth and a backend.

All projects use **React 18**, **Vite** and **Tailwind CSS**.

| # | Project | Concepts |
|---|---------|----------|
| 1 | [Color Changer](#1-color-changer) | `useState`, event handling, rendering lists |
| 2 | [Password Generator](#2-password-generator) | `useState`, `useCallback`, `useEffect`, `useRef`, Clipboard API |
| 3 | [Currency Converter](#3-currency-converter) | Custom hooks, fetching data, controlled inputs, `useId`, `useMemo` |
| 4 | [Theme Toggler](#4-theme-toggler) | Context API, Tailwind dark mode, `localStorage` |
| 5 | [Todo (Context + localStorage)](#5-todo-context--localstorage) | Context API, CRUD, persisting state |
| 6 | [Todo (Redux Toolkit)](#6-todo-redux-toolkit) | `createSlice`, `configureStore`, `useSelector`, `useDispatch` |
| 7 | [MegaBlog](#7-megablog) | React Router, Redux Toolkit, React Hook Form, Appwrite, TinyMCE |

---

## 1. Color Changer

Click a color and the page background changes. The selected color is highlighted.

![Color Changer](docs/screenshots/color-changer.png)

## 2. Password Generator

Generates a random password with a chosen length, optionally including numbers and symbols.

- Uses `crypto.getRandomValues` (not `Math.random`) for secure randomness.
- Every selected character type is guaranteed to appear at least once.
- Strength meter, one-click copy, and a "Generate new password" button.

| Desktop | Mobile |
|---|---|
| ![Password Generator](docs/screenshots/password-generator.png) | ![Password Generator mobile](docs/screenshots/mobile-password-generator.png) |

## 3. Currency Converter

Converts between 300+ currencies using live rates from the free [fawazahmed0 currency API](https://github.com/fawazahmed0/exchange-api).

- The `useCurrencyInfo` custom hook fetches rates and handles loading, errors, and cancelling requests when the currency changes.
- Converts as you type, has a swap button, and shows the current rate.
- Popular currencies (USD, EUR, GBP, PKR…) appear at the top of the list.

| Desktop | Mobile |
|---|---|
| ![Currency Converter](docs/screenshots/currency-converter.png) | ![Currency Converter mobile](docs/screenshots/mobile-currency-converter.png) |

## 4. Theme Toggler

A product card with a light/dark switch. The theme is shared through React Context, applied with Tailwind's `dark:` classes, and remembered in `localStorage`.

| Light | Dark |
|---|---|
| ![Theme Toggler light](docs/screenshots/theme-toggler-light.png) | ![Theme Toggler dark](docs/screenshots/theme-toggler-dark.png) |

## 5. Todo (Context + localStorage)

Add, edit, complete and delete todos. State lives in a React Context provider and is saved to `localStorage`, so todos survive a page reload.

| Desktop | Mobile |
|---|---|
| ![Todo with Context](docs/screenshots/todo-localstorage-context.png) | ![Todo with Context mobile](docs/screenshots/mobile-todo-localstorage-context.png) |

## 6. Todo (Redux Toolkit)

The same todo idea built with Redux Toolkit: a `todoSlice` with `addTodo`, `updateTodo`, `toggleTodo` and `removeTodo`, and IDs from `nanoid`.

![Todo with Redux Toolkit](docs/screenshots/todo-redux-toolkit.png)

## 7. MegaBlog

A blog where users sign up, log in, and write posts with a rich text editor and a featured image.

- **Auth:** sign up, log in and log out with Appwrite. Auth state is kept in Redux.
- **Protected routes:** an `AuthLayout` wrapper redirects users based on whether they're logged in.
- **Posts:** create, edit and delete posts. The slug is generated automatically from the title. Only the author sees Edit and Delete.
- **Forms:** React Hook Form, a TinyMCE editor wired in with `Controller`, and image upload to Appwrite Storage.

| Posts | Post |
|---|---|
| ![MegaBlog home](docs/screenshots/blog-home.png) | ![MegaBlog post](docs/screenshots/blog-post.png) |

| Write a post | Login |
|---|---|
| ![MegaBlog add post](docs/screenshots/blog-add-post.png) | ![MegaBlog login](docs/screenshots/blog-login.png) |

<img src="docs/screenshots/mobile-blog.png" alt="MegaBlog on mobile" width="300" />

> The blog needs an Appwrite project: a database with a posts collection (`title`, `content`, `featuredImage`, `status`, `userId`) and a storage bucket. Put the IDs in `basic-blog/.env`; `.env.example` lists the keys. These screenshots use sample posts.

---

## Running a project

Each project is a separate Vite app:

```bash
git clone https://github.com/themazharhussain/reactjs-projects-learning.git
cd reactjs-projects-learning/<project-folder>
npm install
npm run dev
```

Project folders: `color-changer`, `password-generator`, `currency-converter`, `theme-toggler`, `todo-localstorage-context`, `todo-redux-toolkit`, `basic-blog`.
