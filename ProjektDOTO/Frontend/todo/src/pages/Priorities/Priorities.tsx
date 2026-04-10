import { FC, useEffect, useMemo, useState } from "react";
import { ArrowLeft } from "lucide-react";
import { Link, useParams } from "react-router-dom";
import axios from "axios";
import ProjectLayout from "../../components/Layout/ProjectLayout";
import {
  TaskItem,
  getPriorityLabel,
  getPriorityTone,
  getTaskStatusId,
  mapTaskFromApi,
} from "../../lib/taskUtils";
import { getShowcaseTasks } from "../../lib/showcaseData";

interface PrioritiesProps {}

const Priorities: FC<PrioritiesProps> = () => {
  const [tasks, setTasks] = useState<TaskItem[]>([]);
  const [loading, setLoading] = useState(true);
  const { id } = useParams<{ id: string }>();

  useEffect(() => {
    axios
      .get(`http://localhost:8080/task/gettask/${id}`)
      .then((response) => {
        const apiTasks = response.data.map((task: TaskItem) => mapTaskFromApi(task));
        setTasks(getShowcaseTasks(apiTasks, id));
      })
      .catch((error) => {
        console.error("Error fetching priority tasks:", error);
        setTasks(getShowcaseTasks([], id));
      })
      .finally(() => setLoading(false));
  }, [id]);

  const highPriority = useMemo(
    () => tasks.filter((task) => (task.priorytet ?? 1) === 3),
    [tasks]
  );
  const mediumPriority = useMemo(
    () => tasks.filter((task) => (task.priorytet ?? 1) === 2),
    [tasks]
  );
  const lowPriority = useMemo(
    () => tasks.filter((task) => (task.priorytet ?? 1) === 1),
    [tasks]
  );

  const urgentOpenTasks = useMemo(
    () =>
      highPriority.filter(
        (task) => getTaskStatusId(task.status) !== "completed"
      ),
    [highPriority]
  );

  const renderTaskList = (items: TaskItem[]) => {
    if (items.length === 0) {
      return (
        <div className="bg-green-900 rounded-lg p-4 text-gray-300">
          Brak zadan.
        </div>
      );
    }

    return items.map((task) => (
      <Link
        key={task.idZadanie}
        to={`/project/${id}/task/${task.idZadanie}`}
        className="bg-green-900 rounded-lg p-4 hover:bg-green-800 transition-colors"
      >
        <div className="flex flex-row justify-between items-start gap-3">
          <div>
            <h3 className="font-semibold">{task.tytul}</h3>
            <p className="text-sm text-gray-300 mt-1">{task.status}</p>
          </div>
          <span
            className={`rounded-full border px-3 py-1 text-xs ${getPriorityTone(
              task.priorytet
            )}`}
          >
            {getPriorityLabel(task.priorytet)}
          </span>
        </div>
      </Link>
    ));
  };

  return (
    <ProjectLayout>
      <div className="p-2 text-white grow rounded-lg overflow-x-auto overflow-y-hidden flex flex-col gap-2">
        <div className="border-b-[1px] border-green-950 py-4 flex flex-row items-center gap-2">
          <Link
            to={`/project/${id}`}
            className="flex flex-row items-center gap-2"
          >
            <ArrowLeft />
            Wroc do projektu
          </Link>
          <span>/</span>
          <h1 className="text-xl font-semibold">Priorytety</h1>
        </div>
        <div className="flex flex-col grow py-2 gap-4">
          <div className="grid grid-cols-1 md:grid-cols-4 gap-4 px-4">
            <div className="bg-green-950 rounded-lg p-4 border border-green-900">
              <p className="text-sm text-gray-300">Wszystkie</p>
              <h2 className="text-3xl font-semibold mt-2">{tasks.length}</h2>
            </div>
            <div className="bg-green-950 rounded-lg p-4 border border-green-900">
              <p className="text-sm text-gray-300">Wysoki</p>
              <h2 className="text-3xl font-semibold mt-2">
                {highPriority.length}
              </h2>
            </div>
            <div className="bg-green-950 rounded-lg p-4 border border-green-900">
              <p className="text-sm text-gray-300">Sredni</p>
              <h2 className="text-3xl font-semibold mt-2">
                {mediumPriority.length}
              </h2>
            </div>
            <div className="bg-green-950 rounded-lg p-4 border border-green-900">
              <p className="text-sm text-gray-300">Niski</p>
              <h2 className="text-3xl font-semibold mt-2">
                {lowPriority.length}
              </h2>
            </div>
          </div>

          <div className="px-4">
            <div className="bg-green-950 rounded-lg p-4 border border-green-900">
              <h2 className="text-2xl font-semibold mb-4">Do pilnego ruchu</h2>
              {loading ? (
                <p>Ladowanie...</p>
              ) : urgentOpenTasks.length > 0 ? (
                <div className="grid grid-cols-1 lg:grid-cols-2 gap-4">
                  {urgentOpenTasks.map((task) => (
                    <Link
                      key={task.idZadanie}
                      to={`/project/${id}/task/${task.idZadanie}`}
                      className="bg-green-900 rounded-lg p-4 hover:bg-green-800 transition-colors"
                    >
                      <h3 className="font-semibold">{task.tytul}</h3>
                      <p className="text-sm text-gray-300 mt-1">
                        {task.status}
                      </p>
                    </Link>
                  ))}
                </div>
              ) : (
                <p className="text-gray-300">
                  Brak otwartych zadan o wysokim priorytecie.
                </p>
              )}
            </div>
          </div>

          <div className="grid grid-cols-1 xl:grid-cols-3 gap-4 px-4 grow">
            <div className="bg-green-950 rounded-lg p-4 border border-green-900 flex flex-col gap-4">
              <h2 className="text-xl font-semibold">Wysoki priorytet</h2>
              {renderTaskList(highPriority)}
            </div>
            <div className="bg-green-950 rounded-lg p-4 border border-green-900 flex flex-col gap-4">
              <h2 className="text-xl font-semibold">Sredni priorytet</h2>
              {renderTaskList(mediumPriority)}
            </div>
            <div className="bg-green-950 rounded-lg p-4 border border-green-900 flex flex-col gap-4">
              <h2 className="text-xl font-semibold">Niski priorytet</h2>
              {renderTaskList(lowPriority)}
            </div>
          </div>
        </div>
      </div>
    </ProjectLayout>
  );
};

export default Priorities;
