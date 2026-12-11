import { useState } from "react";

export default function ProjectForm({ onAddProject }) {
  const [title, setTitle] = useState("");
  const [description, setDescription] = useState("");
  const [error, setError] = useState("");

  function handleSubmit(e) {
    e.preventDefault();
    if (!title.trim() || !description.trim()) {
      setError("Please enter both a title and a description.");
      return;
    }

    onAddProject({ 
        title: title.trim(), 
        description: description.trim()
     });

    setTitle("");
    setDescription("");
    setError("");
  }

  return (
    <section className="form-card">
        <h2>Add a New Project</h2>
        <form onSubmit={handleSubmit}>
            <div className="form-group">
                <label htmlFor="project-title">title:</label>
                <input
                    id="project-title"
                    type="text"
                    value={title}
                    onChange={(e) => setTitle(e.target.value)}
                />
            </div>

            <div className="form-group">
                <label htmlFor="project-description">description:</label>
                <textarea
                    id="project-description"
                    rows="3"
                    value={description}
                    onChange={(e) => setDescription(e.target.value)}
                />
            </div>

            {error && <p className="error-message">{error}</p>}
            <button type="submit">Add Project</button>
        </form>
    </section>
  );
}