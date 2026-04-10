import { FC, useState } from "react";
import { BsThreeDots } from "react-icons/bs";
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogHeader,
  DialogTitle,
  DialogTrigger,
} from "../../ui/dialog";
import { Link, useNavigate, useParams } from "react-router-dom";
import { Zadanie } from "../../../types/ZadanieTypes";
import axios from "axios";

interface TaskCardProps {
  task: Zadanie;
}

const TaskCard: FC<TaskCardProps> = ({ task }) => {
  console.log(task);

  const [title, setTitle] = useState("");
  const [desc, setDesc] = useState("");
  const [status, setStatus] = useState("");

  const navigate = useNavigate();

  console.log(status);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");

  const { id, taskId } = useParams<{ id: string; taskId: string }>();

  const handleInputChange = (event: React.ChangeEvent<HTMLInputElement>) => {
    const { name, value } = event.target;
    switch (name) {
      case "title":
        setTitle(value);
        break;
      case "desc":
        setDesc(value);
        break;
    }
  };

  console.log(id);

  const handleSelectChange = (event: React.ChangeEvent<HTMLSelectElement>) => {
    setStatus(event.target.value);
  };

  const handleSubmit = async (event: React.FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    setLoading(true);
    setError("");
    try {
      const response = await axios.put(
        `http://localhost:8080/task/edittask/${task.idZadanie}`,
        {
          tytul: task.tytul,
          opis: task.opis,
          status,
          idProjekt: id,
        }
      );
      alert("Zadanie zaktualizowane");
      setTitle("");
      setDesc("");
      setStatus("");
      setLoading(false);
    } catch (error) {
      setError("Błąd");
      console.error("Error adding user:", error);
      setLoading(false);
    }
  };

  const handleDelete = async (event: React.FormEvent<HTMLFormElement>) => {
    event.preventDefault();

    try {
      const response = await axios.delete(
        `http://localhost:8080/task/deletetask/${task.idZadanie}`
      );
      alert("Zadanie usunięte");
    } catch (error) {
      setError("Błąd");
      console.error("Error adding user:", error);
      setLoading(false);
    }
  };

  return (
    <div className="bg-green-950 hover:bg-green-900 cursor-pointer p-4 rounded-lg">
      <div className="flex flex-row items-center gap-2 justify-between">
        <Link to={`/project/${id}/task/${task.idZadanie}`}>
          <h2>{task.tytul}</h2>
        </Link>

        <Dialog>
          <DialogTrigger className="text-2xl hover:bg-green-950 p-1 rounded-full">
            <BsThreeDots />
          </DialogTrigger>
          <DialogContent className="bg-green-950 border-none text-white">
            <form className="flex flex-col gap-4" onSubmit={handleSubmit}>
              <div className="py-2 flex flex-row justify-between border-b-[1px] border-green-900 mt-2">
                <h2 className="text-xl py-2 font-semibold ">
                  Zmiana statusu zadania
                </h2>
                <button
                  type="button"
                  className="bg-red-500 px-4 py-2 rounded-sm"
                  onClick={(e: any) => handleDelete(e)}
                >
                  Usuń
                </button>
              </div>
              <div className="flex flex-col overflow-auto max-h-[48rem] px-2 gap-4 mb-2">
                <select
                  value={status}
                  className="bg-green-100 rounded-lg p-2 text-black"
                  onChange={handleSelectChange}
                >
                  <option value="" disabled>
                    Wybierz status
                  </option>
                  <option value="Do zrobienia">Do zrobienia</option>
                  <option value="W trakcie">W trakcie</option>
                  <option value="Ukończone">Zakończone</option>
                </select>
              </div>

              <button
                className="p-2 bg-green-900 hover:bg-green-800 rounded-lg"
                type="submit"
              >
                Zmień
              </button>
            </form>
          </DialogContent>
        </Dialog>
      </div>
      <div>
        <p>{task.opis}</p>
      </div>
    </div>
  );
};

export default TaskCard;
