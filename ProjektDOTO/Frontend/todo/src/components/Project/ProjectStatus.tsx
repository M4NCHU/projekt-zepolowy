import { FC } from "react";
import TaskCard from "./Card/TaskCard";
import { TaskItem } from "../../lib/taskUtils";

interface ProjectStatusProps {
  title: string;
  statusId: string;
  tasks?: TaskItem[];
  subtitle?: string;
  emptyMessage?: string;
  onTaskUpdated?: (updatedTask: TaskItem) => void;
  onTaskDeleted?: (taskId: number) => void;
}

const ProjectStatus: FC<ProjectStatusProps> = ({
  title,
  statusId,
  tasks,
  subtitle,
  emptyMessage = "Brak zadan dla tego widoku.",
  onTaskUpdated,
  onTaskDeleted,
}) => {
  return (
    <div
      id={statusId}
      className="min-w-full md:min-w-0 w-full md:w-1/3 px-4 py-4 border-r-[1px] border-green-900 last-of-type:border-none"
    >
      <div className="project-status__header flex flex-row justify-between items-start gap-3">
        <div>
          <h1 className="text-white text-lg font-semibold">{title}</h1>
          {subtitle ? (
            <p className="text-sm text-emerald-100/70 mt-1">{subtitle}</p>
          ) : null}
        </div>
      </div>
      <div className="project-status__cards py-4 h-full flex flex-col gap-4 overflow-y-auto">
        {tasks && tasks.length > 0 ? (
          tasks.map((task) => (
            <TaskCard
              key={task.idZadanie}
              task={task}
              onTaskUpdated={onTaskUpdated}
              onTaskDeleted={onTaskDeleted}
            />
          ))
        ) : (
          <div className="rounded-lg border border-dashed border-green-900 bg-[#0f2324] px-4 py-5 text-sm text-emerald-100/70">
            {emptyMessage}
          </div>
        )}
      </div>
    </div>
  );
};

export default ProjectStatus;
