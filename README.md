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

```text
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
<img width="1401" height="907" alt="image" src="https://github.com/user-attachments/assets/86bd7124-aedb-4ee1-9e4d-89bfe232d4e5" />

<img width="1397" height="816" alt="image" src="https://github.com/user-attachments/assets/312f6d42-9b98-4e7c-af98-d78c97ecd448" />

<img width="1427" height="895" alt="image" src="https://github.com/user-attachments/assets/3a0ab9e1-0f58-41e1-a349-2aede52fc99a" />


