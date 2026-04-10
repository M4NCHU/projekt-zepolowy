import axios from "axios";
import { FC, useEffect, useState } from "react";
import ProjectCard from "../../components/Projects/ProjectCard";
import { Projekt } from "../../types/ProjektTypes";
import { useParams } from "react-router-dom";
import { useAuth } from "../../context/UserContext";
import { Uzytkownik, UzytkownikJWT } from "../../types/UzytkownikTypes";

interface ProjectsProps {}

const Projects: FC<ProjectsProps> = ({}) => {
  const [projectResult, setProjectResult] = useState("");

  const [projects, setProjects] = useState<Projekt[]>([]);
  const [userDetails, setUserDetails] = useState<Uzytkownik>();
  const { id } = useParams<{ id: string }>();

  const { user } = useAuth();

  useEffect(() => {
    const userId = userDetails?.idUzytkownik;
    if (!userId) return;

    axios
      .get<Projekt[] | { items?: Projekt[]; content?: Projekt[] }>(
        `http://localhost:8080/projekt/getProjektByUser/${userId}`,
        {
          headers: {
            Authorization: `Bearer ${localStorage.getItem("auth_token")}`,
          },
        }
      )
      .then((res) => {
        const data = res.data as any;
        const list = Array.isArray(data)
          ? data
          : Array.isArray(data?.items)
          ? data.items
          : Array.isArray(data?.content)
          ? data.content
          : [];
        setProjects(list);
      })
      .catch((err) => {
        console.error("Error fetching projects:", err);
        setProjects([]); // żeby render nie wywalił się na .map
      });
  }, [userDetails?.idUzytkownik]);

  useEffect(() => {
    const token = localStorage.getItem("auth_token");
    console.log("Token from localStorage:", token); // Add this to check the token

    if (!token) {
      console.error("No token available");
      return;
    }

    axios({
      method: "get",
      url: `http://localhost:8080/auth/me`,
      headers: {
        Authorization: `Bearer ${token}`,
      },
    })
      .then(function (response) {
        console.log(response.data);
        setUserDetails(response.data);
      })
      .catch((error) => {
        console.error("Error fetching user details:", error);
      });
  }, []);

  return (
    <div className="container px-4 text-white">
      <div className="projects flex justify-start py-8 flex-wrap gap-4">
        <ProjectCard
          userId={userDetails?.idUzytkownik}
          projecttitle="Utwórz projekt +"
          link="/"
          type="button"
        />
        {Array.isArray(projects) && projects.length > 0 ? (
          projects.map((p, i) => (
            <ProjectCard
              key={i}
              projecttitle={p.tytul}
              link={`/project/${p.idProjekt}`}
            />
          ))
        ) : (
          <span>Nie znaleziono projektów</span>
        )}
      </div>
    </div>
  );
};

export default Projects;
