# 🧮 Calculator

A simple, clean calculator app built with **React + Vite**. Supports basic arithmetic operations with a modern, minimal UI.

## 📸 App UI

![Calculator UI](https://github.com/user-attachments/assets/2faa05ff-c5f6-44a8-b016-23234df7f8ce)

## ✨ Features

- Basic operations: addition, subtraction, multiplication, division
- Bracket support `(` `)` for grouped expressions
- Decimal number support
- Clear (`C`) button to reset
- Clean, card-style UI with soft shadows and rounded buttons
- Built with reusable `Display` and `Button` components

## 🛠️ Tech Stack

- **React 19**
- **Vite 7**
- CSS Modules for scoped styling
- Bootstrap (included as a dependency)

## 📁 Project Structure

```
calculator/
├── src/
│   ├── components/
│   │   ├── display.jsx          # Shows current input/result
│   │   └── butcon.jsx           # Renders all calculator buttons
│   ├── App.jsx                  # Main app logic (state + button handling)
│   └── main.jsx                 # React entry point
├── public/
└── package.json
```

## 🚀 Getting Started

Clone the repo and install dependencies:

```bash
git clone https://github.com/keshav2540/calculator.git
cd calculator
npm install
```

Run the dev server:

```bash
npm run dev
```

Build for production:

```bash
npm run build
```

Preview the production build:

```bash
npm run preview
```

## 🧩 How It Works

- Button clicks append their value to the current expression (`calval` state).
- Pressing `=` evaluates the expression using a scoped `Function` constructor (safer than raw `eval`, since it only evaluates the expression and has no access to outer variables).
- Pressing `C` clears the display.
- Invalid expressions show `Error` instead of crashing the app.

## 📄 License

Free to use for learning and personal projects.
