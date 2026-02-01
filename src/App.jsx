import { useState } from "react";
import Header from "./components/Header";
import ProjectList from "./components/ProjectList";
import AddProjectForm from "./components/AddProjectForm";
import SearchBar from "./components/SearchBar";
import initialProjects from "./data/initialProject";

function App() {
  const [projects, setProjects] = useState(initialProjects);
  const [searchTerm, setSearchTerm] = useState("");

  const addProject = (project) => {
    setProjects([project, ...projects]);
  };

  const filteredProjects = projects.filter((project) =>
    project.title.toLowerCase().includes(searchTerm.toLowerCase())
  );

  return (
    <>
      <Header />
      <main className="container">
        <SearchBar setSearchTerm={setSearchTerm} />
        <AddProjectForm addProject={addProject} />
        <ProjectList projects={filteredProjects} />
      </main>
    </>
  );
}

export default App;
