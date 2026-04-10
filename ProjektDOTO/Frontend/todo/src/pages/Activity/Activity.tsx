import { FC } from "react";
import { ArrowLeft, Bell, CheckCheck, MessageSquare, Users } from "lucide-react";
import { Link, useParams } from "react-router-dom";
import ProjectLayout from "../../components/Layout/ProjectLayout";

interface ActivityProps {}

const activityStats = [
  { label: "Nowe komentarze", value: "14", icon: <MessageSquare size={18} /> },
  { label: "Zamkniete zadania", value: "9", icon: <CheckCheck size={18} /> },
  { label: "Aktywni czlonkowie", value: "6", icon: <Users size={18} /> },
  { label: "Powiadomienia", value: "5", icon: <Bell size={18} /> },
];

const recentActivity = [
  {
    time: "Dzisiaj, 09:12",
    title: "Zmieniono status zadania 'Integracja API logowania'",
    description: "Status przeszedl z 'Do zrobienia' do 'W trakcie'.",
    tag: "Zadania",
  },
  {
    time: "Dzisiaj, 10:40",
    title: "Dodano nowy komentarz do widoku raportow",
    description: "Pojawila sie uwaga dotyczaca eksportu danych i czytelnosci tabeli.",
    tag: "Komentarze",
  },
  {
    time: "Dzisiaj, 12:05",
    title: "Przypisano dwoch uzytkownikow do testow aplikacji",
    description: "Sekcja uczestnikow zostala zaktualizowana o nowe role w projekcie.",
    tag: "Zespol",
  },
  {
    time: "Wczoraj, 16:30",
    title: "Dodano zakladke harmonogramu i priorytetow",
    description: "Rozszerzono panel projektu o dodatkowe widoki pod prezentacje postepu.",
    tag: "Frontend",
  },
  {
    time: "Wczoraj, 18:00",
    title: "Wygenerowano raport aktywnosci tygodniowej",
    description: "Raport zawiera postep prac, zrealizowane zadania i status modułów.",
    tag: "Raporty",
  },
];

const notifications = [
  "Backend API do raportow wymaga jeszcze finalnego testu na danych demo.",
  "Do prezentacji warto przygotowac 3 ekrany: harmonogram, priorytety i kamienie milowe.",
  "Projekt ma wysoki poziom gotowosci wizualnej do screenshotow.",
];

const Activity: FC<ActivityProps> = () => {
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
          <h1 className="text-xl font-semibold">Aktywnosc</h1>
        </div>

        <div className="flex flex-col grow py-2 gap-4">
          <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-4 gap-4 px-4">
            {activityStats.map((stat) => (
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

          <div className="grid grid-cols-1 xl:grid-cols-[2fr,1fr] gap-4 px-4 grow">
            <div className="bg-green-950 rounded-lg p-4 border border-green-900">
              <h2 className="text-2xl font-semibold mb-4">
                Ostatnia aktywnosc zespolu
              </h2>
              <div className="flex flex-col gap-4">
                {recentActivity.map((item) => (
                  <div
                    key={`${item.time}-${item.title}`}
                    className="bg-green-900 rounded-lg p-4"
                  >
                    <div className="flex flex-row items-center justify-between gap-4">
                      <span className="text-sm text-gray-300">{item.time}</span>
                      <span className="text-xs rounded-full border border-green-700 px-3 py-1">
                        {item.tag}
                      </span>
                    </div>
                    <h3 className="font-semibold text-lg mt-3">{item.title}</h3>
                    <p className="text-sm text-gray-300 mt-2">
                      {item.description}
                    </p>
                  </div>
                ))}
              </div>
            </div>

            <div className="bg-green-950 rounded-lg p-4 border border-green-900">
              <h2 className="text-2xl font-semibold mb-4">Wazne notatki</h2>
              <div className="flex flex-col gap-3">
                {notifications.map((note, index) => (
                  <div
                    key={index}
                    className="bg-green-900 rounded-lg p-4 text-sm text-gray-200"
                  >
                    {note}
                  </div>
                ))}
              </div>

              <div className="mt-6 bg-green-900 rounded-lg p-4">
                <h3 className="font-semibold">Status sprintu</h3>
                <p className="text-sm text-gray-300 mt-2">
                  Sprint 4 jest w 78% zakonczony. Najwiekszy progres w tym
                  tygodniu dotyczy widokow frontendowych i raportowania.
                </p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </ProjectLayout>
  );
};

export default Activity;
