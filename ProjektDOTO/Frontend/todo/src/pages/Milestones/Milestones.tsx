import { FC } from "react";
import { ArrowLeft, CheckCircle2, Clock3, Flag, Target } from "lucide-react";
import { Link, useParams } from "react-router-dom";
import ProjectLayout from "../../components/Layout/ProjectLayout";

interface MilestonesProps {}

const milestoneStats = [
  { label: "Wszystkie etapy", value: "6", icon: <Target size={18} /> },
  { label: "Zakonczone", value: "3", icon: <CheckCircle2 size={18} /> },
  { label: "W trakcie", value: "2", icon: <Clock3 size={18} /> },
  { label: "Najblizszy termin", value: "18.04", icon: <Flag size={18} /> },
];

const milestones = [
  {
    title: "Analiza wymagan i podzial modulow",
    owner: "Zespol analityczny",
    deadline: "08.04.2026",
    progress: 100,
    status: "Zakonczony",
    notes:
      "Ustalono zakres aplikacji, podzial backend/frontend oraz podstawowe widoki systemu.",
  },
  {
    title: "Logowanie i autoryzacja uzytkownikow",
    owner: "Backend",
    deadline: "12.04.2026",
    progress: 100,
    status: "Zakonczony",
    notes:
      "JWT, role oraz podstawowe zabezpieczenia endpointow sa juz gotowe.",
  },
  {
    title: "Tablica projektu i szczegoly zadania",
    owner: "Frontend",
    deadline: "15.04.2026",
    progress: 85,
    status: "W trakcie",
    notes:
      "Dziala widok tablicy, szczegoly zadania oraz szybka zmiana statusu.",
  },
  {
    title: "Raporty, harmonogram i priorytety",
    owner: "Frontend",
    deadline: "18.04.2026",
    progress: 70,
    status: "W trakcie",
    notes:
      "Widoki raportowe sa dostepne, ale wymagaja jeszcze dopracowania danych.",
  },
  {
    title: "Testy integracyjne i poprawki UX",
    owner: "QA",
    deadline: "22.04.2026",
    progress: 30,
    status: "Planowany",
    notes:
      "Przygotowano liste scenariuszy testowych i poprawki do prezentacji koncowej.",
  },
  {
    title: "Finalna prezentacja projektu",
    owner: "Caly zespol",
    deadline: "25.04.2026",
    progress: 10,
    status: "Planowany",
    notes:
      "Do dopiecia zostaja screenshoty, demo flow oraz krotki opis architektury.",
  },
];

const Milestones: FC<MilestonesProps> = () => {
  const { id } = useParams<{ id: string }>();

  return (
    <ProjectLayout>
      <div className="p-2 text-white grow rounded-lg overflow-x-auto overflow-y-hidden flex flex-col gap-2">
        <div className="border-b-[1px] border-green-950 py-4 flex flex-row items-center gap-2">
          <Link
            to={`/project/${id}`}
            className="flex flex-row items-center gap-2"
          >
            <ArrowLeft />
            Wroc do projektu
          </Link>
          <span>/</span>
          <h1 className="text-xl font-semibold">Kamienie milowe</h1>
        </div>

        <div className="flex flex-col grow py-2 gap-4">
          <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-4 gap-4 px-4">
            {milestoneStats.map((stat) => (
              <div
                key={stat.label}
                className="bg-green-950 rounded-lg p-4 border border-green-900"
              >
                <div className="flex flex-row items-center justify-between text-gray-300">
                  <p className="text-sm">{stat.label}</p>
                  {stat.icon}
                </div>
                <h2 className="text-3xl font-semibold mt-3">{stat.value}</h2>
              </div>
            ))}
          </div>

          <div className="px-4">
            <div className="bg-green-950 rounded-lg p-4 border border-green-900">
              <h2 className="text-2xl font-semibold mb-4">Mapa postepu</h2>
              <div className="flex flex-col gap-4">
                {milestones.map((milestone, index) => (
                  <div
                    key={milestone.title}
                    className="bg-green-900 rounded-lg p-4"
                  >
                    <div className="flex flex-col lg:flex-row lg:items-start lg:justify-between gap-4">
                      <div className="max-w-3xl">
                        <div className="flex flex-row items-center gap-3 mb-2">
                          <span className="text-sm text-gray-300">
                            Etap {index + 1}
                          </span>
                          <span className="text-xs rounded-full border border-green-700 px-3 py-1">
                            {milestone.status}
                          </span>
                        </div>
                        <h3 className="font-semibold text-lg">
                          {milestone.title}
                        </h3>
                        <p className="text-sm text-gray-300 mt-2">
                          {milestone.notes}
                        </p>
                      </div>
                      <div className="min-w-[14rem]">
                        <p className="text-sm text-gray-300">
                          Odpowiedzialny: {milestone.owner}
                        </p>
                        <p className="text-sm text-gray-300 mt-1">
                          Termin: {milestone.deadline}
                        </p>
                        <div className="mt-3 h-3 rounded-full bg-green-950">
                          <div
                            className="h-3 rounded-full bg-green-400"
                            style={{ width: `${milestone.progress}%` }}
                          />
                        </div>
                        <p className="text-sm mt-2">
                          Postep: {milestone.progress}%
                        </p>
                      </div>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>
      </div>
    </ProjectLayout>
  );
};

export default Milestones;
