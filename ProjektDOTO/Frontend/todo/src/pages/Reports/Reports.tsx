import { FC, useState, useEffect } from "react";

import { ArrowLeft } from "lucide-react";
import SettingItem from "../../components/Settings/SettingItem";
import SelectItem from "../../components/Settings/Select/SelectItem";
import OptionItem from "../../components/Settings/Select/OptionItem";
import { BsSearch } from "react-icons/bs";
import { CgAdd } from "react-icons/cg";
import { Link, useParams } from "react-router-dom";
import axios from "axios";
import { Uzytkownik } from "../../types/UzytkownikTypes";
import CreateUserModal from "../../components/Modals/User/CreateUserModal";
import ProjectLayout from "../../components/Layout/ProjectLayout";

interface ReportsProps {}

interface Report {
  id: number;
  name: string;
  role: string;
}

interface ReportType {
  tytulZadania: string;
  uzytkownik: string;
  data: string;
  status: string;
}

const Reports: FC<ReportsProps> = () => {
  const [Reports, setReports] = useState<ReportType[]>([]);
  const { id } = useParams<{ id: string }>();

  useEffect(() => {
    axios({
      method: "get",
      url: `http://localhost:8080/raport/getRaport/${id}`,
    })
      .then(function (response) {
        console.log(response.data);
        setReports(response.data);
      })
      .catch((error) => {
        console.error("Error fetching Reports:", error);
      });
  }, []);

  return (
    <ProjectLayout>
      <div className="p-2 text-white grow rounded-lg overflow-x-auto overflow-y-hidden flex flex-col gap-2">
        <div className="border-b-[1px] border-green-950 py-4 flex flex-row items-center gap-2">
          <Link to="/Report/1" className="flex flex-row items-center gap-2">
            <ArrowLeft />
            Wróć do projektu
          </Link>
          <span>/</span>
          <h1 className="text-xl font-semibold">Raporty</h1>
        </div>
        <div className="flex flex-col grow md:flex-row py-2 gap-2">
          <div className="w-full grow md:w-full flex flex-col px-4 gap-2">
            <div className="mb-4 flex flex-row items-center justify-between">
              <div className="flex flex-row items-center gap-2">
                <h2 className="font-semibold text-2xl">Lista raportóww</h2>
                <CreateUserModal />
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
              <div className="overflow-x-auto rounded-xl border border-green-950">
                <table className="min-w-full">
                  <thead className="bg-green-950 text-white">
                    <tr>
                      <th className="py-2 px-4 text-left">Data</th>
                      <th className="py-2 px-4 text-left">Zadanie</th>
                      <th className="py-2 px-4 text-left">Czynność</th>
                      <th className="py-2 px-4 text-left">Użytkownik</th>
                    </tr>
                  </thead>
                  <tbody>
                    {Reports &&
                      Reports.map((item, index) => (
                        <tr key={index} className="border-b border-green-950">
                          <td className="py-2 px-4">{item.data}</td>
                          <td className="py-2 px-4">{item.tytulZadania}</td>
                          <td className="py-2 px-4">{item.status}</td>
                          <td className="py-2 px-4">{item.uzytkownik}</td>
                        </tr>
                      ))}
                  </tbody>
                </table>
              </div>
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

export default Reports;
