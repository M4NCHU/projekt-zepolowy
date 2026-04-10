import { FC, useState } from "react";
import { Link, useNavigate, useParams } from "react-router-dom";
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogHeader,
  DialogTitle,
  DialogTrigger,
} from "../ui/dialog";
import Input from "../ui/input";
import Textarea from "../ui/textarea";
import axios from "axios";
import { useAuth } from "../../context/UserContext";

interface ProjectCardProps {
  projecttitle: string;
  link?: string;
  type?: "button" | "link";
  userId?: number | undefined;
}

const ProjectCard: FC<ProjectCardProps> = ({
  projecttitle,
  link,
  type = "link",
  userId,
}) => {
  const defaultClassNames =
    "flex items-center justify-center h-[10rem] w-full md:w-[16rem] rounded-lg shadow-md  border-[1px] hover:bg-green-900 px-12";
  const linkClassNames =
    " bg-green-950 hover:bg-green-900 border-green-900 border-green-900";

  const [title, setTitle] = useState("");
  const [desc, setDesc] = useState("");
  const [status, setStatus] = useState("");

  const navigate = useNavigate();

  console.log(status);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");
  const { user } = useAuth();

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

  const handleSelectChange = (event: React.ChangeEvent<HTMLSelectElement>) => {
    setStatus(event.target.value);
  };

  const handleSubmit = async (event: React.FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    setLoading(true);
    setError("");

    if (!userId) return;

    try {
      console.log("Submitting project:", {
        tytul: title,
        opis: desc,
        uzytkownik: userId,
      });

      const response = await axios.post(
        "http://localhost:8080/projekt/addProjekt",
        {
          tytul: title,
          opis: desc,
          uzytkownikId: userId, // Change 'uzytkownik' to 'uzytkownikId' to match DTO
        }
      );

      console.log("Response received:", response.data);
    } catch (error) {
      console.error("Error occurred:", error);
      setError("An error occurred while submitting the project.");
    } finally {
      setLoading(false);
    }
  };

  return type == "link" ? (
    <Link to={link ? link : ""} className={defaultClassNames + linkClassNames}>
      {projecttitle}
    </Link>
  ) : (
    <Dialog>
      <DialogTrigger
        className={
          defaultClassNames +
          " bg-[#122c2e] hover:bg-[#1d2838] border-[#1b293a]"
        }
      >
        {projecttitle}
      </DialogTrigger>
      <DialogContent className="bg-green-950 border-none text-white">
        <form className="flex flex-col gap-4" onSubmit={handleSubmit}>
          <div className="py-2">
            <h2 className="text-xl py-2 font-semibold border-b-[1px] border-green-900">
              Tworzenie projektu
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
          </div>

          <button
            className="p-2 bg-green-900 hover:bg-green-800 rounded-lg"
            type="submit"
          >
            Dodaj Projekt +
          </button>
        </form>
      </DialogContent>
    </Dialog>
  );
};

export default ProjectCard;
