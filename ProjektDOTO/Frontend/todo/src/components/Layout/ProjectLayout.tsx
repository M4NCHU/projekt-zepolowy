import { FC, useEffect, useState } from "react";
import Sidebar from "../Project/Sidebar/Sidebar";
import { Projekt } from "../../types/ProjektTypes";
import axios from "axios";
import { useParams } from "react-router-dom";

interface ProjectLayoutProps {
  children: React.ReactNode;
}

const ProjectLayout: FC<ProjectLayoutProps> = ({ children }) => {
  const [project, setProject] = useState<Projekt>();
  const { id } = useParams<{ id: string }>();

  useEffect(() => {
    axios({
      method: "get",
      url: `http://localhost:8080/projekt/ProjectDetails/${id}`,
    })
      .then((response) => setProject(response.data))
      .catch((error) => console.error("Error fetching projects:", error));
  }, [id]);

  return (
    <div className="container px-2 py-6 flex gap-6 flex-row w-screen relative">
      <Sidebar project={project} />

      {children}
    </div>
  );
};

export default ProjectLayout;
