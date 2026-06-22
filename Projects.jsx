import { useEffect, useState } from "react";

function Projects() {
  const [projects, setProjects] = useState([]);

  useEffect(() => {
    fetch("http://localhost:5000/projects")
      .then((res) => res.json())
      .then((data) => setProjects(data))
      .catch((err) => console.error(err));
  }, []);

  return (
    <div>
      <h1>Available Projects</h1>

      {projects.map((project) => (
        <div key={project.id}>
          <h3>{project.title}</h3>
          <p>Budget: ₹{project.budget}</p>
          <p>Deadline: {project.deadline}</p>
          <hr />
        </div>
      ))}
    </div>
  );
}

export default Projects;