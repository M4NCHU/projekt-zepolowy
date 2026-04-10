import { FC, useState } from "react";
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogHeader,
  DialogTitle,
  DialogTrigger,
} from "../../ui/dialog";
import { IoIosAddCircleOutline } from "react-icons/io";
import Input from "../../ui/input";
import axios from "axios";
import { useNavigate, useParams } from "react-router-dom";
import { Zadanie } from "../../../types/ZadanieTypes";

interface CreateTaskModalProps {}

const CreateTaskModal: FC<CreateTaskModalProps> = () => {
  const [title, setTitle] = useState("");
  const [desc, setDesc] = useState("");
  const [status, setStatus] = useState("");

  const navigate = useNavigate();

  console.log(status);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");

  const { id } = useParams<{ id: string }>();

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
      const response = await axios.post("http://localhost:8080/task/addtask", {
        tytul: title,
        opis: desc,
        status,
        priorytet: 1,
        idProjekt: id,
      });
      alert("Zadanie dodane");
      setTitle("");
      setDesc("");
      setStatus("");
      setLoading(false);
      navigate(`/project/${id}`);
    } catch (error) {
      setError("Błąd");
      console.error("Error adding user:", error);
      setLoading(false);
    }
  };

  return (
    <Dialog>
      <DialogTrigger className="text-2xl hover:bg-green-950 p-1 rounded-full">
        <IoIosAddCircleOutline />
      </DialogTrigger>
      <DialogContent className="bg-green-950 border-none text-white">
        <form className="flex flex-col gap-4" onSubmit={handleSubmit}>
          <div className="py-2">
            <h2 className="text-xl py-2 font-semibold border-b-[1px] border-green-900">
              Tworzenie zadania
            </h2>
          </div>
          <div className="flex flex-col overflow-auto max-h-[48rem] px-2 gap-4 mb-2">
            <Input
              label="Tytuł"
              name="title"
              value={title}
              onChange={handleInputChange}
            />
            <Input
              label="Opis"
              name="desc"
              value={desc}
              onChange={handleInputChange}
            />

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
            Dodaj Zadanie +
          </button>
        </form>
      </DialogContent>
    </Dialog>
  );
};

export default CreateTaskModal;
