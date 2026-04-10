import { TaskItem } from "./taskUtils";

const createTask = (
  idZadanie: number,
  tytul: string,
  opis: string,
  status: string,
  dataDodania: string,
  dataZakonczenia: string,
  priorytet: number,
  projectId?: string
): TaskItem => ({
  idZadanie,
  tytul,
  opis,
  status,
  data_dodania: dataDodania,
  data_zakonczenia: dataZakonczenia,
  dataDodania,
  dataZakonczenia,
  priorytet,
  idKomentarz: 0,
  idProjekt: Number(projectId) || 1,
  uzytkownicy: [
    { idUzytkownik: 1, imie: "Anna", nazwisko: "Kowalska" },
    { idUzytkownik: 2, imie: "Jan", nazwisko: "Nowak" },
  ],
});

export const buildShowcaseTasks = (projectId?: string): TaskItem[] => [
  createTask(
    9001,
    "Przygotowanie widoku logowania",
    "Dopracowanie formularza, walidacji i komunikatow bledu.",
    "W trakcie",
    "2026-04-08T08:30:00",
    "2026-04-14T14:00:00",
    3,
    projectId
  ),
  createTask(
    9002,
    "Integracja raportow z backendem",
    "Polaczenie tabel raportowych z endpointami oraz fallbackiem demo.",
    "Do zrobienia",
    "2026-04-09T09:00:00",
    "2026-04-16T12:30:00",
    3,
    projectId
  ),
  createTask(
    9003,
    "Edycja szczegolow zadania",
    "Mozliwosc zmiany tytulu, opisu, statusu i priorytetu.",
    "Ukonczone",
    "2026-04-06T11:20:00",
    "2026-04-10T16:10:00",
    2,
    projectId
  ),
  createTask(
    9004,
    "Zakladka harmonogramu",
    "Widok terminow i najblizszych zadan dla prowadzacego.",
    "W trakcie",
    "2026-04-10T10:15:00",
    "2026-04-18T09:30:00",
    2,
    projectId
  ),
  createTask(
    9005,
    "Sekcja priorytetow",
    "Podzial zadan na grupy wraz z szybkim podgladem pilnych tematow.",
    "Do zrobienia",
    "2026-04-11T13:45:00",
    "2026-04-19T15:00:00",
    1,
    projectId
  ),
  createTask(
    9006,
    "Testy scenariuszy demo",
    "Sprawdzenie przejsc miedzy zakladkami i przygotowanie screenow.",
    "Do zrobienia",
    "2026-04-12T12:00:00",
    "2026-04-22T17:00:00",
    2,
    projectId
  ),
];

export const getShowcaseTasks = (
  apiTasks: TaskItem[],
  projectId?: string
): TaskItem[] => {
  const fallbackTasks = buildShowcaseTasks(projectId);

  if (apiTasks.length === 0) {
    return fallbackTasks;
  }

  const existingIds = new Set(apiTasks.map((task) => task.idZadanie));
  const missingCount = Math.max(0, 6 - apiTasks.length);
  const supplementation = fallbackTasks
    .filter((task) => !existingIds.has(task.idZadanie))
    .slice(0, missingCount);

  return [...apiTasks, ...supplementation];
};
