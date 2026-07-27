# React Developer Portfolio - Practical 3

This project is an extended modern React portfolio application built to demonstrate state management, multi-page routing, form handling, and API integration while strictly preserving existing UI/UX designs.

## 🚀 Features added in Practical 3

- **GitHub API Integration**: Fetching projects dynamically using the GitHub REST API (`https://api.github.com/users/<USERNAME>/repos`).
- **Loading State**: Uses a custom CSS-only `Spinner` component with smooth animations while API data is fetched.
- **Error State**: Displays a robust error message with a 'Retry' button if the API request fails.
- **Search Feature**: Real-time filtering (client-side) allowing users to search repositories by name instantly.
- **Responsive UI**: A fully responsive CSS Grid layout displaying individual `RepoCard` components with details like stars, language, last updated dates, and an open link.
- **React Hooks**: Using `useEffect` to fetch data only on mount and `useState` to manage repositories, loading status, errors, and search strings.

## 🚀 Features added in Practical 2

- **React Router DOM v6**: Seamless Single Page Application (SPA) navigation without page reloads.
- **Dynamic Multi-Page Navigation**: Isolated routes for `Home`, `Projects`, `Contact`, and a custom `404 Not Found` fallback page.
- **Controlled Forms (`useState`)**: Fully controlled Contact form with real-time live preview of entered values.
- **Live Character Counter**: Dynamic character counter bound to the message textarea.
- **Component State Toggles**: Interactive toggles including a boolean conditionally rendered element.
- **Dark/Light Mode Theme Switcher**: CSS global mode toggling mechanism applied to the root element.

## 🛠️ Technology Stack

- **React 18** (Functional Components, Hooks)
- **Vite** (Build Tool)
- **React Router DOM v6** (Client-side Routing)
- **Vanilla CSS** (No External Frameworks)

## 📁 Project Structure

```
src/
├── components/
│   ├── ErrorMessage.jsx  # Handles API error fallbacks
│   ├── ErrorMessage.css
│   ├── Navbar.jsx        # Navigation & Theme Toggler
│   ├── RepoCard.jsx      # Individual repository details
│   ├── RepoCard.css
│   ├── Spinner.jsx       # Custom CSS Loading Spinner
│   └── Spinner.css
├── pages/
│   ├── Home.jsx          # Landing page (Header, About, Skills)
│   ├── Projects.jsx      # Repositories & API Logic
│   ├── Contact.jsx       # Controlled Form logic
│   └── NotFound.jsx      # Generic 404 Route
├── App.jsx               # Routes Configuration
├── main.jsx              # BrowserRouter Context Entry
├── theme.css             # Theme mode styling variables
└── ...
```

## 💻 Running Locally

1. Install dependencies:
   ```bash
   npm install
   ```

2. Start the Vite Development Server:
   ```bash
   npm run dev
   ```

3. Open your browser and navigate to `http://localhost:5173`.

---

*This branch represents Practical 3, satisfying all functional requirements (API Integration, Conditional Rendering, Search) without destructively altering prior CSS footprints.*
