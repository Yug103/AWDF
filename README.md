# React Developer Portfolio - Practical 2

This project is an extended modern React portfolio application built to demonstrate state management, multi-page routing, and form handling while strictly preserving existing UI/UX designs.

## 🚀 Features added in Practical 2

- **React Router DOM v6**: Seamless Single Page Application (SPA) navigation without page reloads.
- **Dynamic Multi-Page Navigation**: Isolated routes for `Home`, `Projects`, `Contact`, and a custom `404 Not Found` fallback page.
- **Controlled Forms (`useState`)**: Fully controlled Contact form with real-time live preview of entered values (Name, Email, Message).
- **Live Character Counter**: Dynamic character counter bound to the message textarea.
- **Component State Toggles**: Interactive toggles including a "Show/Hide Tips" conditional rendering system.
- **Dark/Light Mode Theme Switcher**: CSS global mode toggling mechanism applied to the `<html/>` root, preserving all original `var(...)` color palettes perfectly.

## 🛠️ Technology Stack

- **React 18** (Functional Components, Hooks)
- **Vite** (Build Tool)
- **React Router DOM v6** (Client-side Routing)
- **Vanilla CSS** (No External Frameworks like Tailwind)

## 📁 Project Structure

```
src/
├── components/
│   └── Navbar.jsx        # Navigation & Theme Toggler
├── pages/
│   ├── Home.jsx          # Landing page (Header, About, Skills)
│   ├── Projects.jsx      # Showcases project cards 
│   ├── Contact.jsx       # Controlled Form logic
│   └── NotFound.jsx      # Generic 404 Route
├── App.jsx               # Routes Configuration
├── main.jsx              # BrowserRouter Context Entry
├── theme.css             # Theme mode styling variables
└── ...
```

## 💻 Running Locally

1. Install modules:
   ```bash
   npm install
   ```

2. Start the Vite Development Server:
   ```bash
   npm run dev
   ```

3. Open your browser and navigate to the localhost port provided (usually `http://localhost:5173`).

---

*This branch (`practical2`) acts as a direct continuation of the first practical design, satisfying all functional requirements without destructively altering prior CSS footprints.*
