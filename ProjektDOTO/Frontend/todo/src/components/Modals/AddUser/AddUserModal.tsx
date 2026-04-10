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

interface AddUserModalProps {}

interface UsersList {
  idUzytkownik: number;
  login: string;
  imie: string;
  nazwisko: string;
  nazwaRola: string;
}

const AddUserModal: FC<AddUserModalProps> = ({}) => {
  const [title, setTitle] = useState("");
  const [desc, setDesc] = useState("");
  const [status, setStatus] = useState("");
  const [userDetails, setUserDetails] = useState<Uzytkownik>();
  const [users, setUsers] = useState<UsersList[]>();

  const navigate = useNavigate();

  console.log(status);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");

  const { id, task } = useParams<{ id: string; task: string }>();

  useEffect(() => {
    axios({
      method: "get",
      url: `http://localhost:8080/uzytkownicy/lista`,
    })
      .then(function (response) {
        console.log(response.data);
        setUsers(response.data);
      })
      .catch((error) => {
        console.error("Error fetching user details:", error);
      });
  }, []);

  const handleSubmit = async (idUser: number) => {
    try {
      const payload = {
        idProjektu: id,
        idUzytkownika: idUser,
      };

      const response = await axios.post(
        "http://localhost:8080/projekt/add_user_project",
        payload
      );

      if (response.status === 200) {
        alert("Użytkownik dodany");
      } else {
        throw new Error(`Serwer zwrócił status ${response.status}`);
      }
    } catch (error) {
      if (axios.isAxiosError(error)) {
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
        <p className="hidden md:block">Dodaj z listy</p>
      </DialogTrigger>
      <DialogContent className="bg-green-950 border-none text-white">
        <div className="py-2">
          <h2 className="text-xl py-2 font-semibold border-b-[1px] border-green-900">
            Dodawanie użytkownika
          </h2>
        </div>
        <div className="flex flex-col overflow-auto max-h-[48rem] px-2 gap-4 mb-2">
          {users
            ? users.map((u, i) => (
                <div className="flex flex-row justify-between items-center border p-2 border-green-400 rounded-lg">
                  <p>{u.login}</p>
                  <button
                    className="p-2 font-bold text-2xl"
                    type="button"
                    key={i}
                    onClick={() => handleSubmit(u.idUzytkownik)}
                  >
                    +
                  </button>
                </div>
              ))
            : "no users"}
        </div>
      </DialogContent>
    </Dialog>
  );
};

export default AddUserModal;
