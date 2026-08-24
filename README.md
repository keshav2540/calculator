# Calculator

A sleek, dark-themed calculator built with React and Vite — featuring a glassmorphism UI with a purple-glow gradient background and full keyboard support.

**Live Demo:** [keshav2540.github.io/calculator](https://keshav2540.github.io/calculator)

## Features

- Basic arithmetic operations (addition, subtraction, multiplication, division)
- Parentheses support for complex expressions
- Backspace (`⌫`) to delete the last character
- Clear (`C`) button to reset the display
- Full keyboard support — type numbers/operators directly, `Enter` to calculate, `Backspace` to delete, `Escape` to clear
- Safe expression evaluation — invalid input shows `Error` instead of crashing
- Dark glassmorphism design with a frosted-glass card and purple accent glow
- Fully responsive layout

## Tech Stack

- **React 19** – UI library
- **Vite 7** – build tool and dev server
- **CSS Modules** – component-scoped styling
- **Bootstrap** – base utility styles
- **ESLint** – code linting
- **gh-pages** – deployment to GitHub Pages

## Project Structure

```
calculator/
├── public/
├── src/
│   ├── components/
│   │   ├── display.jsx
│   │   ├── Display.module.css
│   │   ├── butcon.jsx
│   │   └── butcon.module.css
│   ├── App.jsx
│   ├── App.module.css
│   ├── index.css
│   └── main.jsx
├── index.html
├── package.json
└── vite.config.js
```

## Getting Started

### Prerequisites

- [Node.js](https://nodejs.org/) (v18 or higher recommended)
- npm

### Installation

```bash
git clone https://github.com/keshav2540/calculator.git
cd calculator
npm install
```

### Run Locally

```bash
npm run dev
```

The app will be available at `http://localhost:5173`.

### Build for Production

```bash
npm run build
```

### Preview Production Build

```bash
npm run preview
```

## Deployment

This project is set up to deploy to GitHub Pages using `gh-pages`:

```bash
npm run deploy
```

## Scripts

| Script | Description |
|---|---|
| `npm run dev` | Start the development server |
| `npm run build` | Build the app for production |
| `npm run lint` | Run ESLint on the codebase |
| `npm run preview` | Preview the production build locally |
| `npm run deploy` | Deploy the `dist` folder to GitHub Pages |

## Keyboard Shortcuts

| Key | Action |
|---|---|
| `0-9`, `.`, `+`, `-`, `*`, `/`, `(`, `)` | Enter values/operators |
| `Enter` or `=` | Calculate result |
| `Backspace` | Delete last character |
| `Escape` | Clear display |

## Author

**Keshav** — [@keshav2540](https://github.com/keshav2540)

## License

This project is open source and available for personal or educational use.
