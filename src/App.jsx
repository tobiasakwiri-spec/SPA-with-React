import { useState, useEffect } from 'react';
import Header from './components/Header';
import ProjectForm from './components/ProjectForm';
import ProjectList from './components/ProjectList';
import SearchBar from './components/SearchBar';
import './App.css'

const API_URL = import.meta.env.VITE_API_URL || 'http://localhost:3001/projects';

export default function App() {
  const [projects, setProjects] = useState([]);
  const [searchTerm, setSearchTerm] = useState('');

  useEffect(() => {
    fetch(API_URL)
      .then((response) => response.json())
      .then((data) => setProjects(data))
      .catch((error) => console.error('Error fetching projects:', error));
  }, []);

  function handleAddProject(newProject) {
    fetch(API_URL, {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
      },
      body: JSON.stringify(newProject),
    })
      .then((response) => response.json())
      .then((savedProject) => {
        setProjects((prevProjects) => [...prevProjects, savedProject]);
      })
      .catch((error) => console.error('Error adding project:', error));
  }

  const filteredProjects = projects.filter((project) =>
    project.title.toLowerCase().includes(searchTerm.toLowerCase()) ||
    project.description.toLowerCase().includes(searchTerm.toLowerCase())
  );

return (
        <div className="app-container">
            <Header />
            <main className="main-content">
              <ProjectForm onAddProject={handleAddProject} />
              <section className="project-section">
                <SearchBar searchTerm={searchTerm} onSearchChange={setSearchTerm} />
                <ProjectList projects={filteredProjects} />
              </section>
            </main>
        </div>
);
}