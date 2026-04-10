import { ArrowBigLeft, ArrowBigRight } from "lucide-react";
import { FC, useEffect, useMemo, useState } from "react";
import ProjectStatus from "../../components/Project/ProjectStatus";
import ProjectLayout from "../../components/Layout/ProjectLayout";
import axios from "axios";
import { Zadanie } from "../../types/ZadanieTypes";
import CreateTaskModal from "../../components/Modals/Task/CreateTaskModal";
import { useParams } from "react-router-dom";
import { Projekt } from "../../types/ProjektTypes";

interface ProjectProps {}

const Project: FC<ProjectProps> = ({}) => {
  const [currentStatusId, setCurrentStatusId] = useState<number>(1);
  const [tasks, setTasks] = useState<Zadanie[]>([]);
  const [project, setProject] = useState<Projekt>();

  const mapStatus = (status: string) => {
    const s = status.toLowerCase().trim();

    if (s === "completed") return "Ukończone";
    if (s === "in progress") return "W trakcie";
    if (s === "todo" || s === "to do" || s === "pending") return "Do zrobienia";

    return status;
  };

  const { id } = useParams<{ id: string }>();
  // Use useMemo to dynamically calculate completed and in-progress tasks
  const completed = useMemo(
    () => tasks.filter((x) => x.status === "Ukończone"),
    [tasks]
  );
  const inProgress = useMemo(
    () => tasks.filter((x) => x.status === "W trakcie"),
    [tasks]
  );

  const todo = useMemo(
    () => tasks.filter((x) => x.status === "Do zrobienia"),
    [tasks]
  );

  const handleScrollDown = () => {
    setCurrentStatusId((prevId) => (prevId < 3 ? prevId + 1 : prevId));
    scroll("#status-" + (currentStatusId + 1));
  };

  const handleScrollUp = () => {
    setCurrentStatusId((prevId) => (prevId > 1 ? prevId - 1 : prevId));
    scroll("#status-" + (currentStatusId - 1));
  };

  const handleAddTask = (newTask: Zadanie) => {
    setTasks((prevTasks) => [...prevTasks, newTask]);
  };

  const scroll = (selector: string) => {
    const element = document.querySelector(selector);
    if (element) {
      element.scrollIntoView({ behavior: "smooth" });
    }
  };

  useEffect(() => {
    axios({
      method: "get",
      url: `http://localhost:8080/projekt/ProjectDetails/1`,
    })
      .then((response) => setProject(response.data))
      .catch((error) => console.error("Error fetching projects:", error));
  }, []);

  useEffect(() => {
    axios
      .get(`http://localhost:8080/task/gettask/${id}`)
      .then((response) => {
        const fixed = response.data.map((task: Zadanie) => ({
          ...task,
          status: mapStatus(task.status),
        }));

        setTasks(fixed);
      })
      .catch((error) => console.error("Error fetching tasks:", error));
  }, [id]);

  return (
    <ProjectLayout>
      <div className="p-0 text-white grow rounded-lg overflow-x-auto overflow-y-hidden flex flex-row">
        <h1>test</h1>
        <ProjectStatus
          statusId={`status-1`}
          title="Do zrobienia"
          tasks={todo}
        />
        <ProjectStatus
          statusId={`status-2`}
          title="W trakcie"
          tasks={inProgress}
        />
        <ProjectStatus
          statusId={`status-3`}
          title="Ukończone"
          tasks={completed}
        />
      </div>
      <div className="absolute bottom-16 right-5 flex flex-row gap-2 md:hidden">
        <button
          onClick={handleScrollUp}
          className="bg-green-500 p-2 rounded-full"
        >
          <ArrowBigLeft />
        </button>
        <button
          onClick={handleScrollDown}
          className="bg-green-500 p-2 rounded-full"
        >
          <ArrowBigRight />
        </button>
      </div>
    </ProjectLayout>
  );
};

export default Project;
