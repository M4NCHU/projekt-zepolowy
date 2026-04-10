import { ArrowBigLeft, ArrowBigRight } from "lucide-react";
import { FC, useEffect, useMemo, useState } from "react";
import ProjectStatus from "../../components/Project/ProjectStatus";
import ProjectLayout from "../../components/Layout/ProjectLayout";
import axios from "axios";
import { useParams } from "react-router-dom";
import { Projekt } from "../../types/ProjektTypes";
import {
  TaskItem,
  getTaskSearchText,
  getTaskStatusId,
  mapTaskFromApi,
} from "../../lib/taskUtils";

interface ProjectProps {}

const Project: FC<ProjectProps> = ({}) => {
  const [currentStatusId, setCurrentStatusId] = useState<number>(1);
  const [tasks, setTasks] = useState<TaskItem[]>([]);
  const [project, setProject] = useState<Projekt>();
  const [searchQuery, setSearchQuery] = useState("");
  const [sortBy, setSortBy] = useState("newest");
  const [priorityFilter, setPriorityFilter] = useState("all");

  const { id } = useParams<{ id: string }>();

  const handleScrollDown = () => {
    setCurrentStatusId((prevId) => (prevId < 3 ? prevId + 1 : prevId));
    scroll("#status-" + (currentStatusId + 1));
  };

  const handleScrollUp = () => {
    setCurrentStatusId((prevId) => (prevId > 1 ? prevId - 1 : prevId));
    scroll("#status-" + (currentStatusId - 1));
  };

  const handleUpdateTask = (updatedTask: TaskItem) => {
    setTasks((prevTasks) =>
      prevTasks.map((task) =>
        task.idZadanie === updatedTask.idZadanie
          ? mapTaskFromApi(updatedTask)
          : task
      )
    );
  };

  const handleDeleteTask = (taskId: number) => {
    setTasks((prevTasks) =>
      prevTasks.filter((task) => task.idZadanie !== taskId)
    );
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
      url: `http://localhost:8080/projekt/ProjectDetails/${id}`,
    })
      .then((response) => setProject(response.data))
      .catch((error) => console.error("Error fetching projects:", error));
  }, [id]);

  useEffect(() => {
    axios
      .get(`http://localhost:8080/task/gettask/${id}`)
      .then((response) => {
        setTasks(response.data.map((task: TaskItem) => mapTaskFromApi(task)));
      })
      .catch((error) => console.error("Error fetching tasks:", error));
  }, [id]);

  const filteredTasks = useMemo(() => {
    const query = searchQuery.trim().toLowerCase();

    const filtered = tasks.filter((task) => {
      const matchesQuery = !query || getTaskSearchText(task).includes(query);
      const matchesPriority =
        priorityFilter === "all" ||
        String(task.priorytet ?? 1) === priorityFilter;

      return matchesQuery && matchesPriority;
    });

    return [...filtered].sort((left, right) => {
      if (sortBy === "title") {
        return left.tytul.localeCompare(right.tytul, "pl");
      }

      const leftDate = new Date(
        left.dataDodania || left.data_dodania || 0
      ).getTime();
      const rightDate = new Date(
        right.dataDodania || right.data_dodania || 0
      ).getTime();

      if (sortBy === "oldest") {
        return leftDate - rightDate;
      }

      return rightDate - leftDate;
    });
  }, [priorityFilter, searchQuery, sortBy, tasks]);

  const completed = useMemo(
    () =>
      filteredTasks.filter((task) => getTaskStatusId(task.status) === "completed"),
    [filteredTasks]
  );
  const inProgress = useMemo(
    () =>
      filteredTasks.filter(
        (task) => getTaskStatusId(task.status) === "in-progress"
      ),
    [filteredTasks]
  );
  const todo = useMemo(
    () => filteredTasks.filter((task) => getTaskStatusId(task.status) === "todo"),
    [filteredTasks]
  );

  const completionRate = tasks.length
    ? Math.round(
        (tasks.filter((task) => getTaskStatusId(task.status) === "completed")
          .length /
          tasks.length) *
          100
      )
    : 0;

  return (
    <ProjectLayout>
      <div className="text-white grow rounded-lg overflow-hidden flex flex-col gap-4 min-w-0">
        <section className="rounded-2xl border border-green-900 bg-[#0f2021]/95 p-5 shadow-lg shadow-black/20">
          <div className="flex flex-col gap-6 xl:flex-row xl:items-start xl:justify-between">
            <div className="max-w-3xl">
              <p className="text-sm uppercase tracking-[0.24em] text-emerald-100/60">
                Centrum projektu
              </p>
              <h1 className="mt-2 text-3xl font-semibold">
                {project?.tytul || "Projekt"}
              </h1>
              <p className="mt-3 max-w-2xl text-sm text-emerald-100/75">
                {project?.opis || "Brak opisu projektu."}
              </p>
            </div>

            <div className="grid gap-3 sm:grid-cols-3 xl:min-w-[28rem]">
              <div className="rounded-xl border border-green-900 bg-[#132728] p-4">
                <p className="text-sm text-emerald-100/60">Wszystkie zadania</p>
                <p className="mt-2 text-2xl font-semibold">{tasks.length}</p>
              </div>
              <div className="rounded-xl border border-green-900 bg-[#132728] p-4">
                <p className="text-sm text-emerald-100/60">Po filtrach</p>
                <p className="mt-2 text-2xl font-semibold">
                  {filteredTasks.length}
                </p>
              </div>
              <div className="rounded-xl border border-green-900 bg-[#132728] p-4">
                <p className="text-sm text-emerald-100/60">Postep</p>
                <p className="mt-2 text-2xl font-semibold">{completionRate}%</p>
                <div className="mt-3 h-2 rounded-full bg-black/20">
                  <div
                    className="h-2 rounded-full bg-emerald-400 transition-all"
                    style={{ width: `${completionRate}%` }}
                  />
                </div>
              </div>
            </div>
          </div>

          <div className="mt-6 grid gap-3 lg:grid-cols-[minmax(0,2fr),repeat(2,minmax(0,1fr))]">
            <label className="flex flex-col gap-2">
              <span className="text-sm text-emerald-100/70">
                Szukaj po tytule lub opisie
              </span>
              <input
                value={searchQuery}
                onChange={(event) => setSearchQuery(event.target.value)}
                placeholder="np. API, logowanie, raport"
                className="rounded-xl border border-green-900 bg-[#132728] px-4 py-3 text-white outline-none transition focus:border-emerald-400"
              />
            </label>

            <label className="flex flex-col gap-2">
              <span className="text-sm text-emerald-100/70">Sortowanie</span>
              <select
                value={sortBy}
                onChange={(event) => setSortBy(event.target.value)}
                className="rounded-xl border border-green-900 bg-[#132728] px-4 py-3 text-white outline-none transition focus:border-emerald-400"
              >
                <option value="newest">Najnowsze</option>
                <option value="oldest">Najstarsze</option>
                <option value="title">Alfabetycznie</option>
              </select>
            </label>

            <label className="flex flex-col gap-2">
              <span className="text-sm text-emerald-100/70">Priorytet</span>
              <select
                value={priorityFilter}
                onChange={(event) => setPriorityFilter(event.target.value)}
                className="rounded-xl border border-green-900 bg-[#132728] px-4 py-3 text-white outline-none transition focus:border-emerald-400"
              >
                <option value="all">Wszystkie</option>
                <option value="1">Niski</option>
                <option value="2">Sredni</option>
                <option value="3">Wysoki</option>
              </select>
            </label>
          </div>
        </section>

        <div className="p-0 text-white grow rounded-lg overflow-x-auto overflow-y-hidden flex flex-row bg-[#0b191a]/60 border border-green-900 min-h-[26rem]">
          <ProjectStatus
            statusId="status-1"
            title="Do zrobienia"
            tasks={todo}
            subtitle={`${todo.length} zadan`}
            emptyMessage="Brak zadan do wykonania w aktualnym widoku."
            onTaskUpdated={handleUpdateTask}
            onTaskDeleted={handleDeleteTask}
          />
          <ProjectStatus
            statusId="status-2"
            title="W trakcie"
            tasks={inProgress}
            subtitle={`${inProgress.length} zadan`}
            emptyMessage="Nic nie jest teraz w realizacji."
            onTaskUpdated={handleUpdateTask}
            onTaskDeleted={handleDeleteTask}
          />
          <ProjectStatus
            statusId="status-3"
            title="Ukonczone"
            tasks={completed}
            subtitle={`${completed.length} zadan`}
            emptyMessage="Nie ma jeszcze ukonczonych zadan."
            onTaskUpdated={handleUpdateTask}
            onTaskDeleted={handleDeleteTask}
          />
        </div>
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
