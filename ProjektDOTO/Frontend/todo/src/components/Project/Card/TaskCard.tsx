import { FC, useEffect, useState } from "react";
import { BsThreeDots } from "react-icons/bs";
import { Dialog, DialogContent, DialogTrigger } from "../../ui/dialog";
import { Link, useParams } from "react-router-dom";
import axios from "axios";
import {
  TaskItem,
  getPriorityLabel,
  getPriorityTone,
  getTaskCompletedAt,
  getTaskStatusLabel,
  mapTaskFromApi,
} from "../../../lib/taskUtils";

interface TaskCardProps {
  task: TaskItem;
  onTaskUpdated?: (updatedTask: TaskItem) => void;
  onTaskDeleted?: (taskId: number) => void;
}

const TaskCard: FC<TaskCardProps> = ({
  task,
  onTaskUpdated,
  onTaskDeleted,
}) => {
  const [status, setStatus] = useState(task.status);
  const [isOpen, setIsOpen] = useState(false);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");
  const { id } = useParams<{ id: string }>();

  useEffect(() => {
    setStatus(task.status);
  }, [task.status]);

  const handleSubmit = async (event: React.FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    setLoading(true);
    setError("");

    try {
      const response = await axios.put<Partial<TaskItem>>(
        `http://localhost:8080/task/edittask/${task.idZadanie}`,
        {
          tytul: task.tytul,
          opis: task.opis,
          status: getTaskStatusLabel(status),
          dataZakonczenia:
            getTaskStatusLabel(status) === "Ukonczone"
              ? getTaskCompletedAt(task) || new Date().toISOString()
              : getTaskCompletedAt(task),
          priorytet: task.priorytet ?? 1,
        }
      );

      onTaskUpdated?.(
        mapTaskFromApi({
          ...task,
          ...response.data,
          status: response.data.status || status,
        } as TaskItem)
      );
      setIsOpen(false);
    } catch (updateError) {
      setError("Nie udalo sie zapisac statusu zadania.");
      console.error("Error updating task:", updateError);
    } finally {
      setLoading(false);
    }
  };

  const handleDelete = async () => {
    setLoading(true);
    setError("");

    try {
      await axios.delete(`http://localhost:8080/task/deletetask/${task.idZadanie}`);
      onTaskDeleted?.(task.idZadanie);
      setIsOpen(false);
    } catch (deleteError) {
      setError("Nie udalo sie usunac zadania.");
      console.error("Error deleting task:", deleteError);
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="bg-green-950 hover:bg-green-900 cursor-pointer p-4 rounded-lg border border-transparent hover:border-green-800 transition-colors">
      <div className="flex flex-row items-center gap-2 justify-between">
        <Link
          to={`/project/${task.idProjekt ?? id}/task/${task.idZadanie}`}
          className="min-w-0 grow"
        >
          <h2 className="font-semibold truncate">{task.tytul}</h2>
        </Link>

        <Dialog open={isOpen} onOpenChange={setIsOpen}>
          <DialogTrigger className="text-2xl hover:bg-green-950 p-1 rounded-full">
            <BsThreeDots />
          </DialogTrigger>
          <DialogContent className="bg-green-950 border-none text-white">
            <form className="flex flex-col gap-4" onSubmit={handleSubmit}>
              <div className="py-2 flex flex-row justify-between border-b-[1px] border-green-900 mt-2 gap-4">
                <div>
                  <h2 className="text-xl py-2 font-semibold">
                    Szybka zmiana statusu
                  </h2>
                  <p className="text-sm text-emerald-100/70">{task.tytul}</p>
                </div>
                <button
                  type="button"
                  className="bg-red-500 px-4 py-2 rounded-sm h-fit"
                  onClick={handleDelete}
                  disabled={loading}
                >
                  Usun
                </button>
              </div>

              <div className="flex flex-wrap gap-2 px-2">
                <span
                  className={`inline-flex items-center rounded-full border px-3 py-1 text-xs font-medium ${getPriorityTone(
                    task.priorytet
                  )}`}
                >
                  Priorytet: {getPriorityLabel(task.priorytet)}
                </span>
                <span className="inline-flex items-center rounded-full border border-sky-500/40 bg-sky-500/20 px-3 py-1 text-xs font-medium text-sky-100">
                  Status: {getTaskStatusLabel(task.status)}
                </span>
              </div>

              <div className="flex flex-col overflow-auto max-h-[48rem] px-2 gap-4 mb-2">
                <select
                  value={status}
                  className="bg-green-100 rounded-lg p-2 text-black"
                  onChange={(event) => setStatus(event.target.value)}
                >
                  <option value="Do zrobienia">Do zrobienia</option>
                  <option value="W trakcie">W trakcie</option>
                  <option value="Ukonczone">Ukonczone</option>
                </select>

                {error ? (
                  <p className="rounded-lg bg-red-500/15 px-3 py-2 text-sm text-red-100">
                    {error}
                  </p>
                ) : null}

                <Link
                  to={`/project/${task.idProjekt ?? id}/task/${task.idZadanie}`}
                  className="text-sm text-emerald-100/80 underline underline-offset-4"
                  onClick={() => setIsOpen(false)}
                >
                  Otworz szczegoly zadania
                </Link>
              </div>

              <button
                className="p-2 bg-green-900 hover:bg-green-800 rounded-lg disabled:opacity-70"
                type="submit"
                disabled={loading}
              >
                {loading ? "Zapisywanie..." : "Zapisz zmiane"}
              </button>
            </form>
          </DialogContent>
        </Dialog>
      </div>

      <div className="mt-3 flex flex-wrap gap-2">
        <span className="inline-flex items-center rounded-full border border-sky-500/40 bg-sky-500/20 px-2.5 py-1 text-xs font-medium text-sky-100">
          {getTaskStatusLabel(task.status)}
        </span>
        <span
          className={`inline-flex items-center rounded-full border px-2.5 py-1 text-xs font-medium ${getPriorityTone(
            task.priorytet
          )}`}
        >
          {getPriorityLabel(task.priorytet)}
        </span>
      </div>

      <div className="mt-3">
        <p className="line-clamp-3 text-sm text-emerald-100/80">
          {task.opis || "Brak opisu dla tego zadania."}
        </p>
      </div>
    </div>
  );
};

export default TaskCard;
