import { FC } from "react";
import { IoIosAddCircleOutline } from "react-icons/io";
import { BsThreeDots } from "react-icons/bs";
import ActionButton from "./ActionButton";
import ProjectCard from "../Projects/ProjectCard";
import TaskCard from "./Card/TaskCard";
import CreateTaskModal from "../Modals/Task/CreateTaskModal";
import { Zadanie } from "../../types/ZadanieTypes";

interface ProjectStatusProps {
  title: string;
  statusId: string;
  tasks?: Zadanie[];
}

const ProjectStatus: FC<ProjectStatusProps> = ({ title, statusId, tasks }) => {
  return (
    <div
      id={statusId}
      className="min-w-full md:min-w-0 w-1/3 px-4 py-4 border-r-[1px] border-green-900 last-of-type:border-none "
    >
      <div className="project-status__header flex flex-row justify-between">
        <h1 className="text-white text-lg font-semibold">{title}</h1>
        <div className="project-status__actions flex flex-row items-center gap-2">
          <ActionButton icon={<BsThreeDots />} />
        </div>
      </div>
      <div className="project-status__cards py-4 h-full flex flex-col gap-4 overflow-y-auto">
        {tasks
          ? tasks.map((t, i) => <TaskCard key={i} task={t} />)
          : "Nie znaleziono zadań"}
      </div>
    </div>
  );
};

export default ProjectStatus;
