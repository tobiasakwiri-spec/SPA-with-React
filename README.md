# Personal Project Showcase App

A responsive React Single Page Application (SPA) built with Vite to display, search, and add portfolio projects.

## Features
- **Project Display:** Fetches and renders portfolio projects from a mock backend ('db.json') into clean, responsive project cards.
- **Add New Projects:** Provides an interactive form ('ProjectForm') to submit new projects, updating both the UI state and the 'json-server' database.
- **Live Search Filtering:** Allows users to dynamically filter displayed projects by title or description in real time ('searchBar').
- **Automated Testing:** Includes unit and integration tests configured with Vitest and React Testing Library ('App.test.jsx').

## Live Demo
- **Frontend (Vercel): https://spa-with-react-theta.vercel.app
- **Backend API (Render): https://spa-with-react.onrender.com/projects

## Tech Stack
- **Frontend:** React, Vite, CSS3
- **Mmock Backend:** JSON Server ('db.json')
- **Testing:** Vitest, React Testing Library, jsdom

## Getting Started

### Prerequisites
- Node.js (V18 or higher recommended)
- npm

### Installation
1. Clone the repository:
   '''bash
   git clone https://github.com/tobiasakwiri-spec/SPA-with-React.git
   cd SPA-with-React
   '''

2. Install dependencies:
   '''bash
   npm install
   '''

### Running the Aplication
Because this project uses 'json-server' as a mock API alongside the Vite dev server, run both in separate terminal tabs:

1. **Start the JSON Server backend** (runs on 'http://localhost:3001'):
   '''bash
   npm run server
   '''

2. **Start the Vite development server** (runs on 'http://localhost:5173'):
   '''bash
   npm run dev
   '''

### Running Tests
To run the Vitest test suite:
'''bash
npm test
'''

## Project Structure
'''text
SPA-with-React/
|--public/
|--src/
|  |---Components/
|  |   |---Header.jsx
|  |   |---ProjectCard.jsx
|  |   |---ProjectForm.jsx
|  |   |---ProjectList.jsx
|  |   |---SearchBar.jsx
|  |--App.css
|  |--App.jsx
|  |--App.test.jsx
|  |--index.css
|  |--main.jsx
|  |--setupTests.js
|--db.json
|--package.json
|--Vite.config.js
'''