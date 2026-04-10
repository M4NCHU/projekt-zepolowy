import { FC, useEffect, useState } from "react";
import ProjectLayout from "../../components/Layout/ProjectLayout";
import { ArrowLeft } from "lucide-react";
import CommentSection from "../../components/Task/CommentSection/CommentSection";
import { Link, useParams } from "react-router-dom";
import axios from "axios";
import Textarea from "../../components/ui/textarea";
import {
  TaskItem,
  formatTaskDate,
  getPriorityLabel,
  getPriorityTone,
  getTaskCompletedAt,
  getTaskStatusLabel,
  mapTaskFromApi,
} from "../../lib/taskUtils";

interface TaskProps {}

const Task: FC<TaskProps> = ({}) => {
  const { id, task: taskId } = useParams<{ id: string; task: string }>();
  const [task, setTask] = useState<TaskItem | null>(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");
  const [isEditing, setIsEditing] = useState(false);
  const [isSaving, setIsSaving] = useState(false);
  const [formData, setFormData] = useState({
    tytul: "",
    opis: "",
    status: "Do zrobienia",
    priorytet: "1",
  });

  useEffect(() => {
    if (!id || !taskId) {
      setError("Brakuje identyfikatora zadania lub projektu.");
      setLoading(false);
      return;
    }

    setLoading(true);
    setError("");

    axios
      .get(`http://localhost:8080/task/gettask/${id}`)
      .then((response) => {
        const selectedTask = response.data
          .map((item: TaskItem) => mapTaskFromApi(item))
          .find((item: TaskItem) => String(item.idZadanie) === taskId);

        if (!selectedTask) {
          setError("Nie znaleziono wybranego zadania.");
          setTask(null);
          return;
        }

        setTask(selectedTask);
        setFormData({
          tytul: selectedTask.tytul,
          opis: selectedTask.opis || "",
          status: getTaskStatusLabel(selectedTask.status),
          priorytet: String(selectedTask.priorytet ?? 1),
        });
      })
      .catch((fetchError) => {
        console.error("Error fetching task:", fetchError);
        setError("Nie udalo sie pobrac szczegolow zadania.");
      })
      .finally(() => setLoading(false));
  }, [id, taskId]);

  const handleFormChange = (
    event: React.ChangeEvent<
      HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement
    >
  ) => {
    const { name, value } = event.target;
    setFormData((previous) => ({
      ...previous,
      [name]: value,
    }));
  };

  const handleCancelEdit = () => {
    if (!task) {
      return;
    }

    setFormData({
      tytul: task.tytul,
      opis: task.opis || "",
      status: getTaskStatusLabel(task.status),
      priorytet: String(task.priorytet ?? 1),
    });
    setIsEditing(false);
  };

  const handleSave = async () => {
    if (!task || !taskId) {
      return;
    }

    setIsSaving(true);
    setError("");

    try {
      const response = await axios.put<Partial<TaskItem>>(
        `http://localhost:8080/task/edittask/${taskId}`,
        {
          tytul: formData.tytul.trim(),
          opis: formData.opis.trim(),
          status: formData.status,
          dataZakonczenia:
            formData.status === "Ukonczone"
              ? getTaskCompletedAt(task) || new Date().toISOString()
              : getTaskCompletedAt(task),
          priorytet: Number(formData.priorytet),
        }
      );

      const updatedTask = mapTaskFromApi({
        ...task,
        ...response.data,
        tytul: formData.tytul.trim(),
        opis: formData.opis.trim(),
        status: response.data.status || formData.status,
        priorytet: Number(formData.priorytet),
      } as TaskItem);

      setTask(updatedTask);
      setFormData({
        tytul: updatedTask.tytul,
        opis: updatedTask.opis || "",
        status: getTaskStatusLabel(updatedTask.status),
        priorytet: String(updatedTask.priorytet ?? 1),
      });
      setIsEditing(false);
    } catch (saveError) {
      console.error("Error saving task:", saveError);
      setError("Nie udalo sie zapisac zmian.");
    } finally {
      setIsSaving(false);
    }
  };

  if (loading) {
    return (
      <ProjectLayout>
        <div className="p-6 text-white grow rounded-lg bg-[#0f2021]/95 border border-green-900">
          Ladowanie szczegolow zadania...
        </div>
      </ProjectLayout>
    );
  }

  if (!task) {
    return (
      <ProjectLayout>
        <div className="p-6 text-white grow rounded-lg bg-[#0f2021]/95 border border-green-900 flex flex-col gap-4">
          <p>{error || "Nie znaleziono zadania."}</p>
          <Link to={`/project/${id}`} className="underline underline-offset-4">
            Wroc do projektu
          </Link>
        </div>
      </ProjectLayout>
    );
  }

  return (
    <ProjectLayout>
      <div className="p-2 text-white grow rounded-lg overflow-x-auto overflow-y-hidden flex flex-col gap-4 min-w-0">
        <div className="border-b-[1px] border-green-950 py-4 flex flex-row items-center gap-2">
          <Link
            to={`/project/${id}`}
            className="flex flex-row items-center gap-2 text-emerald-100/80 hover:text-white transition-colors"
          >
            <ArrowLeft />
            Wroc do projektu
          </Link>
          <span>/</span>
          <h1 className="text-xl font-semibold">{task.tytul}</h1>
        </div>

        {error ? (
          <p className="rounded-lg bg-red-500/15 px-4 py-3 text-sm text-red-100">
            {error}
          </p>
        ) : null}

        <div className="flex flex-col grow xl:flex-row py-2 gap-4 min-w-0">
          <div className="w-full grow xl:w-3/5 flex flex-col gap-4 min-w-0">
            <div className="rounded-2xl border border-green-900 bg-[#0f2021]/95 p-5">
              <div className="flex flex-col gap-4 lg:flex-row lg:items-start lg:justify-between">
                <div className="min-w-0">
                  <p className="text-sm uppercase tracking-[0.24em] text-emerald-100/60">
                    Szczegoly zadania
                  </p>
                  {isEditing ? (
                    <input
                      name="tytul"
                      value={formData.tytul}
                      onChange={handleFormChange}
                      className="mt-3 w-full rounded-xl border border-green-900 bg-[#132728] px-4 py-3 text-2xl font-semibold text-white outline-none transition focus:border-emerald-400"
                    />
                  ) : (
                    <h2 className="mt-3 text-3xl font-semibold break-words">
                      {task.tytul}
                    </h2>
                  )}

                  <div className="mt-4 flex flex-wrap gap-2">
                    <span className="inline-flex items-center rounded-full border border-sky-500/40 bg-sky-500/20 px-3 py-1 text-sm font-medium text-sky-100">
                      {getTaskStatusLabel(task.status)}
                    </span>
                    <span
                      className={`inline-flex items-center rounded-full border px-3 py-1 text-sm font-medium ${getPriorityTone(
                        task.priorytet
                      )}`}
                    >
                      Priorytet: {getPriorityLabel(task.priorytet)}
                    </span>
                  </div>
                </div>

                <div className="flex flex-wrap gap-2">
                  {isEditing ? (
                    <>
                      <button
                        type="button"
                        onClick={handleCancelEdit}
                        className="rounded-xl border border-green-900 px-4 py-2 text-sm text-emerald-100/80 hover:bg-[#132728]"
                        disabled={isSaving}
                      >
                        Anuluj
                      </button>
                      <button
                        type="button"
                        onClick={handleSave}
                        className="rounded-xl bg-green-900 px-4 py-2 text-sm hover:bg-green-800 disabled:opacity-70"
                        disabled={isSaving}
                      >
                        {isSaving ? "Zapisywanie..." : "Zapisz zmiany"}
                      </button>
                    </>
                  ) : (
                    <button
                      type="button"
                      onClick={() => setIsEditing(true)}
                      className="rounded-xl bg-green-900 px-4 py-2 text-sm hover:bg-green-800"
                    >
                      Edytuj zadanie
                    </button>
                  )}
                </div>
              </div>

              <div className="mt-6 grid gap-3 md:grid-cols-3">
                <div className="rounded-xl border border-green-900 bg-[#132728] p-4">
                  <p className="text-sm text-emerald-100/60">Data dodania</p>
                  <p className="mt-2 text-sm">
                    {formatTaskDate(task.dataDodania || task.data_dodania)}
                  </p>
                </div>
                <div className="rounded-xl border border-green-900 bg-[#132728] p-4">
                  <p className="text-sm text-emerald-100/60">Data zakonczenia</p>
                  <p className="mt-2 text-sm">
                    {formatTaskDate(task.dataZakonczenia || task.data_zakonczenia)}
                  </p>
                </div>
                <div className="rounded-xl border border-green-900 bg-[#132728] p-4">
                  <p className="text-sm text-emerald-100/60">Przypisani</p>
                  <div className="mt-2 flex flex-wrap gap-2">
                    {task.uzytkownicy && task.uzytkownicy.length > 0 ? (
                      task.uzytkownicy.map((user) => (
                        <span
                          key={user.idUzytkownik}
                          className="rounded-full border border-green-800 bg-green-900/60 px-3 py-1 text-xs"
                        >
                          {user.imie} {user.nazwisko}
                        </span>
                      ))
                    ) : (
                      <span className="text-sm text-emerald-100/70">
                        Brak przypisanych osob
                      </span>
                    )}
                  </div>
                </div>
              </div>
            </div>

            <div className="rounded-2xl border border-green-900 bg-[#0f2021]/95 p-5 min-h-[18rem]">
              <div className="flex items-center justify-between gap-3">
                <h3 className="font-semibold text-lg">Opis</h3>
                {isEditing ? (
                  <div className="flex flex-wrap gap-3">
                    <label className="flex items-center gap-2 text-sm text-emerald-100/75">
                      Status
                      <select
                        name="status"
                        value={formData.status}
                        onChange={handleFormChange}
                        className="rounded-lg border border-green-900 bg-[#132728] px-3 py-2 text-white outline-none focus:border-emerald-400"
                      >
                        <option value="Do zrobienia">Do zrobienia</option>
                        <option value="W trakcie">W trakcie</option>
                        <option value="Ukonczone">Ukonczone</option>
                      </select>
                    </label>
                    <label className="flex items-center gap-2 text-sm text-emerald-100/75">
                      Priorytet
                      <select
                        name="priorytet"
                        value={formData.priorytet}
                        onChange={handleFormChange}
                        className="rounded-lg border border-green-900 bg-[#132728] px-3 py-2 text-white outline-none focus:border-emerald-400"
                      >
                        <option value="1">Niski</option>
                        <option value="2">Sredni</option>
                        <option value="3">Wysoki</option>
                      </select>
                    </label>
                  </div>
                ) : null}
              </div>

              <div className="mt-4">
                {isEditing ? (
                  <Textarea
                    name="opis"
                    value={formData.opis}
                    onChange={handleFormChange}
                    className="min-h-[14rem] bg-[#132728] text-white"
                  />
                ) : (
                  <p className="whitespace-pre-wrap text-emerald-100/85">
                    {task.opis || "Brak opisu dla tego zadania."}
                  </p>
                )}
              </div>
            </div>
          </div>

          <div className="w-full xl:w-2/5 min-w-0">
            <div className="rounded-2xl border border-green-900 bg-[#0f2021]/95 p-3 h-full">
              <div className="px-2 pb-3">
                <h3 className="font-semibold">Dyskusja</h3>
                <p className="text-sm text-emerald-100/65">
                  Komentarze pozostaja widoczne obok szczegolow zadania.
                </p>
              </div>

              <CommentSection />
            </div>
          </div>
        </div>
      </div>
    </ProjectLayout>
  );
};

export default Task;
