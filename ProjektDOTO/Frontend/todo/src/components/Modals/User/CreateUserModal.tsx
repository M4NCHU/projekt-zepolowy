import { FC, useState } from "react";
import { Dialog, DialogContent, DialogTrigger } from "../../ui/dialog";
import { IoIosAddCircleOutline } from "react-icons/io";
import Input from "../../ui/input";
import axios from "axios";

interface CreateUserModalProps {}

const CreateUserModal: FC<CreateUserModalProps> = ({}) => {
  const [email, setEmail] = useState("");
  const [imie, setImie] = useState("");
  const [login, setLogin] = useState("");
  const [nazwisko, setNazwisko] = useState("");
  const [passwordHash, setPassword] = useState("");
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");

  const handleInputChange = (event: React.ChangeEvent<HTMLInputElement>) => {
    const { name, value } = event.target;
    switch (name) {
      case "email":
        setEmail(value);
        break;
      case "imie":
        setImie(value);
        break;
      case "login":
        setLogin(value);
        break;
      case "nazwisko":
        setNazwisko(value);
        break;
      case "passwordHash":
        setPassword(value);
        break;
    }
  };

  const handleSubmit = async (event: React.FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    setLoading(true);
    setError("");
    try {
      const response = await axios.post(
        "http://localhost:8080/uzytkownicy/adduser",
        {
          email,
          imie,
          login,
          nazwisko,
          passwordHash,
        }
      );
      alert("User added successfully");
      setEmail("");
      setImie("");
      setLogin("");
      setNazwisko("");
      setPassword("");
      setLoading(false);
      // Close dialog logic goes here
    } catch (error) {
      setError("Failed to add user");
      console.error("Error adding user:", error);
      setLoading(false);
    }
  };

  return (
    <Dialog>
      <DialogTrigger asChild>
        <button className="text-2xl hover:bg-green-950 p-1 rounded-full">
          <IoIosAddCircleOutline />
        </button>
      </DialogTrigger>
      <DialogContent className="bg-green-950 border-none text-white">
        <form onSubmit={handleSubmit} className="flex flex-col gap-4">
          <div className="py-2">
            <h2 className="text-xl py-2 font-semibold border-b-[1px] border-green-900">
              Dodawanie użytkownika
            </h2>
          </div>
          <div className="flex flex-col overflow-auto max-h-[48rem] px-2 gap-4 mb-2">
            <Input
              label="Email"
              name="email"
              value={email}
              onChange={handleInputChange}
            />
            <Input
              label="Imie"
              name="imie"
              value={imie}
              onChange={handleInputChange}
            />
            <Input
              label="Login"
              name="login"
              value={login}
              onChange={handleInputChange}
            />
            <Input
              label="Nazwisko"
              name="nazwisko"
              value={nazwisko}
              onChange={handleInputChange}
            />
            <Input
              label="Password"
              type="password"
              name="passwordHash"
              value={passwordHash}
              onChange={handleInputChange}
            />
          </div>
          {error && <p className="text-red-500">{error}</p>}
          <button
            className="p-2 bg-green-900 hover:bg-green-800 rounded-lg"
            type="submit"
            disabled={loading}
          >
            {loading ? "Adding..." : "Add User +"}
          </button>
        </form>
      </DialogContent>
    </Dialog>
  );
};

export default CreateUserModal;
