import { FC, useState, useEffect } from "react";
import ProjectLayout from "../../components/Layout/ProjectLayout";
import { ArrowLeft } from "lucide-react";
import SettingItem from "../../components/Settings/SettingItem";
import SelectItem from "../../components/Settings/Select/SelectItem";
import OptionItem from "../../components/Settings/Select/OptionItem";
import ParticipantItem from "../../components/Participants/ParticipantItem";
import { BsSearch } from "react-icons/bs";
import { CgAdd } from "react-icons/cg";
import { Link, useParams } from "react-router-dom";
import axios from "axios";
import { Uzytkownik } from "../../types/UzytkownikTypes";
import CreateUserModal from "../../components/Modals/User/CreateUserModal";
import AddUserModal from "../../components/Modals/AddUser/AddUserModal";

interface ParticipantsProps {}

interface Participant {
  id: number;
  name: string;
  role: string;
}

const Participants: FC<ParticipantsProps> = () => {
  const [participants, setParticipants] = useState<Uzytkownik[]>([]);

  const { id } = useParams<{ id: string }>();

  console.log(id);

  useEffect(() => {
    axios({
      method: "get",
      url: `http://localhost:8080/projekt/getUzytkownikByProjekt/${id}`,
    })
      .then(function (response) {
        setParticipants(response.data);
      })
      .catch((error) => {
        console.error("Error fetching participants:", error);
      });
  }, []);

  return (
    <ProjectLayout>
      <div className="p-2 text-white grow rounded-lg overflow-x-auto overflow-y-hidden flex flex-col gap-2">
        <div className="border-b-[1px] border-green-950 py-4 flex flex-row items-center gap-2">
          <Link to="/project/1" className="flex flex-row items-center gap-2">
            <ArrowLeft />
            Wróć do projektu
          </Link>
          <span>/</span>
          <h1 className="text-xl font-semibold">Projekt</h1>
        </div>
        <div className="flex flex-col grow md:flex-row py-2 gap-2">
          <div className="w-full grow md:w-full flex flex-col px-4 gap-2">
            <div className="mb-4 flex flex-row items-center justify-between">
              <div className="flex flex-row items-center gap-2">
                <h2 className="font-semibold text-2xl">
                  Lista członków projektu
                </h2>
                <CreateUserModal />
                <AddUserModal />
              </div>
              <div className="flex flex-row items-center gap-2">
                <input
                  type="text"
                  className="p-2 hidden md:block rounded-lg text-white placeholder:text-black bg-green-200"
                  placeholder="Wyszukaj uczestnika"
                />
                <button className="rounded-full hover:bg-green-950 p-4">
                  <BsSearch />
                </button>
              </div>
            </div>
            <div className="task-details flex flex-col grow gap-4 overflow-y-auto h-[40rem]">
              {participants.map((participant, i) => (
                <ParticipantItem key={i} participant={participant} />
              ))}
            </div>
            <button className="bg-green-950 hover:bg-green-900 rounded-lg p-2">
              Dodaj użytkownika
            </button>
          </div>
        </div>
      </div>
    </ProjectLayout>
  );
};

export default Participants;
