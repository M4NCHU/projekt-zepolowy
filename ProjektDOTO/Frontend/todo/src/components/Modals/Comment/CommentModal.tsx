import { FC, useEffect, useState } from "react";
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogHeader,
  DialogTitle,
  DialogTrigger,
} from "../../ui/dialog";
import Input from "../../ui/input";
import { useNavigate, useParams } from "react-router-dom";
import axios from "axios";
import { Uzytkownik } from "../../../types/UzytkownikTypes";

interface CommentModalProps {}

const CommentModal: FC<CommentModalProps> = ({}) => {
  const [title, setTitle] = useState("");
  const [desc, setDesc] = useState("");
  const [status, setStatus] = useState("");
  const [userDetails, setUserDetails] = useState<Uzytkownik>();

  const navigate = useNavigate();

  console.log(status);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");

  const { id, task } = useParams<{ id: string; task: string }>();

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

  useEffect(() => {
    const token = localStorage.getItem("auth_token");
    console.log("Token from localStorage:", token);

    if (!token) {
      console.error("No token available");
      return;
    }

    axios({
      method: "get",
      url: `http://localhost:8080/auth/me`,
      headers: {
        Authorization: `Bearer ${token}`,
      },
    })
      .then(function (response) {
        console.log(response.data);
        setUserDetails(response.data);
      })
      .catch((error) => {
        console.error("Error fetching user details:", error);
      });
  }, []);

  console.log(id);

  const handleSelectChange = (event: React.ChangeEvent<HTMLSelectElement>) => {
    setStatus(event.target.value);
  };

  const handleSubmit = async (event: React.FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    if (!userDetails) {
      setError("Brak szczegółów użytkownika.");
      return; // Wyjście z funkcji, jeśli brak userDetails
    }

    setLoading(true);
    setError("");

    try {
      const payload = {
        dataDodania: new Date().toISOString(), // Generowanie bieżącej daty i czasu
        komentarz: title,
        idUzytkownik: userDetails.idUzytkownik, // Usunięcie opcjonalnego łańcucha, userDetails są już sprawdzone
        idZadanie: task,
      };

      const response = await axios.post(
        "http://localhost:8080/comment/addComment",
        payload
      );

      if (response.status === 200) {
        alert("Komentarz dodany"); // Poprawna literówka "dodatny" na "dodany"
        setTitle("");
        setDesc("");
        setStatus("");
        navigate(`/project/${id}`);
      } else {
        throw new Error(`Serwer zwrócił status ${response.status}`);
      }
    } catch (error) {
      if (axios.isAxiosError(error)) {
        // Sprawdzenie, czy błąd jest błędem Axios i wyświetlenie odpowiedniej wiadomości
        setError(
          `Błąd podczas dodawania komentarza: ${
            error.response?.data || error.message
          }`
        );
      } else {
        setError("Nieznany błąd podczas dodawania komentarza.");
      }
      console.error("Error adding comment:", error);
    } finally {
      setLoading(false);
    }
  };

  return (
    <Dialog>
      <DialogTrigger className="bg-green-950 hover:bg-green-900 rounded-lg p-2">
        <p className="hidden md:block">Dodaj komentarz +</p>
        <p className="block md:hidden">Komentarze</p>
      </DialogTrigger>
      <DialogContent className="bg-green-950 border-none text-white">
        <form className="flex flex-col gap-4" onSubmit={handleSubmit}>
          <div className="py-2">
            <h2 className="text-xl py-2 font-semibold border-b-[1px] border-green-900">
              Tworzenie komentarza
            </h2>
          </div>
          <div className="flex flex-col overflow-auto max-h-[48rem] px-2 gap-4 mb-2">
            <Input
              label="Tytuł"
              name="title"
              value={title}
              onChange={handleInputChange}
            />
          </div>

          <button
            className="p-2 bg-green-900 hover:bg-green-800 rounded-lg"
            type="submit"
          >
            Dodaj komentarz +
          </button>
        </form>
      </DialogContent>
    </Dialog>
  );
};

export default CommentModal;
