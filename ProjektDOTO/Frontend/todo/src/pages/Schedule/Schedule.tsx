import { FC, useEffect, useMemo, useState } from "react";
import { ArrowLeft } from "lucide-react";
import { Link, useParams } from "react-router-dom";
import axios from "axios";
import ProjectLayout from "../../components/Layout/ProjectLayout";
import {
  TaskItem,
  formatTaskDate,
  getPriorityLabel,
  getPriorityTone,
  getTaskStatusId,
  mapTaskFromApi,
} from "../../lib/taskUtils";
import { getShowcaseTasks } from "../../lib/showcaseData";

interface ScheduleProps {}

const Schedule: FC<ScheduleProps> = () => {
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
        console.error("Error fetching schedule tasks:", error);
        setTasks(getShowcaseTasks([], id));
      })
      .finally(() => setLoading(false));
  }, [id]);

  const getMainDate = (task: TaskItem) =>
    task.dataZakonczenia ||
    task.data_zakonczenia ||
    task.dataDodania ||
    task.data_dodania ||
    null;

  const sortedTasks = useMemo(
    () =>
      [...tasks].sort((left, right) => {
        const leftTime = new Date(getMainDate(left) || 0).getTime();
        const rightTime = new Date(getMainDate(right) || 0).getTime();

        return leftTime - rightTime;
      }),
    [tasks]
  );

  const nextTasks = useMemo(
    () =>
      sortedTasks
        .filter((task) => getTaskStatusId(task.status) !== "completed")
        .slice(0, 4),
    [sortedTasks]
  );

  const tasksWithDate = tasks.filter((task) => Boolean(getMainDate(task)));
  const completedTasks = tasks.filter(
    (task) => getTaskStatusId(task.status) === "completed"
  );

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
          <h1 className="text-xl font-semibold">Harmonogram</h1>
        </div>
        <div className="flex flex-col grow py-2 gap-4">
          <div className="grid grid-cols-1 md:grid-cols-3 gap-4 px-4">
            <div className="bg-green-950 rounded-lg p-4 border border-green-900">
              <p className="text-sm text-gray-300">Wszystkie zadania</p>
              <h2 className="text-3xl font-semibold mt-2">{tasks.length}</h2>
            </div>
            <div className="bg-green-950 rounded-lg p-4 border border-green-900">
              <p className="text-sm text-gray-300">Z data</p>
              <h2 className="text-3xl font-semibold mt-2">
                {tasksWithDate.length}
              </h2>
            </div>
            <div className="bg-green-950 rounded-lg p-4 border border-green-900">
              <p className="text-sm text-gray-300">Ukonczone</p>
              <h2 className="text-3xl font-semibold mt-2">
                {completedTasks.length}
              </h2>
            </div>
          </div>

          <div className="px-4">
            <div className="bg-green-950 rounded-lg p-4 border border-green-900">
              <h2 className="text-2xl font-semibold mb-4">
                Najblizsze zadania
              </h2>
              <div className="grid grid-cols-1 lg:grid-cols-2 gap-4">
                {nextTasks.length > 0 ? (
                  nextTasks.map((task) => (
                    <Link
                      key={task.idZadanie}
                      to={`/project/${id}/task/${task.idZadanie}`}
                      className="bg-green-900 rounded-lg p-4 hover:bg-green-800 transition-colors"
                    >
                      <div className="flex flex-row justify-between items-start gap-3">
                        <div>
                          <h3 className="font-semibold">{task.tytul}</h3>
                          <p className="text-sm text-gray-300 mt-1">
                            {formatTaskDate(getMainDate(task))}
                          </p>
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
                  ))
                ) : (
                  <div className="text-gray-300">Brak zadan do pokazania.</div>
                )}
              </div>
            </div>
          </div>

          <div className="px-4 grow">
            <div className="bg-green-950 rounded-lg p-4 border border-green-900 h-full">
              <h2 className="text-2xl font-semibold mb-4">Pelny harmonogram</h2>
              {loading ? (
                <p>Ladowanie...</p>
              ) : (
                <div className="overflow-x-auto rounded-xl border border-green-900">
                  <table className="min-w-full">
                    <thead className="bg-green-900 text-white">
                      <tr>
                        <th className="py-3 px-4 text-left">Data</th>
                        <th className="py-3 px-4 text-left">Zadanie</th>
                        <th className="py-3 px-4 text-left">Status</th>
                        <th className="py-3 px-4 text-left">Priorytet</th>
                        <th className="py-3 px-4 text-left">Osoby</th>
                      </tr>
                    </thead>
                    <tbody>
                      {sortedTasks.length > 0 ? (
                        sortedTasks.map((task) => (
                          <tr
                            key={task.idZadanie}
                            className="border-b border-green-900"
                          >
                            <td className="py-3 px-4">
                              {formatTaskDate(getMainDate(task))}
                            </td>
                            <td className="py-3 px-4">
                              <Link
                                to={`/project/${id}/task/${task.idZadanie}`}
                                className="hover:underline"
                              >
                                {task.tytul}
                              </Link>
                            </td>
                            <td className="py-3 px-4">{task.status}</td>
                            <td className="py-3 px-4">
                              {getPriorityLabel(task.priorytet)}
                            </td>
                            <td className="py-3 px-4">
                              {task.uzytkownicy && task.uzytkownicy.length > 0
                                ? task.uzytkownicy
                                    .map(
                                      (user) =>
                                        `${user.imie} ${user.nazwisko}`
                                    )
                                    .join(", ")
                                : "Brak"}
                            </td>
                          </tr>
                        ))
                      ) : (
                        <tr>
                          <td className="py-4 px-4" colSpan={5}>
                            Brak danych harmonogramu.
                          </td>
                        </tr>
                      )}
                    </tbody>
                  </table>
                </div>
              )}
            </div>
          </div>
        </div>
      </div>
    </ProjectLayout>
  );
};

export default Schedule;
