import { Zadanie as BaseZadanie } from "../types/ZadanieTypes";

export type TaskItem = Omit<BaseZadanie, "status"> & {
  status: string;
  dataDodania?: string | null;
  dataZakonczenia?: string | null;
  data_dodania?: string | null;
  data_zakonczenia?: string | null;
  priorytet?: number | null;
  idProjekt?: number;
  uzytkownicy?: Array<{
    idUzytkownik: number;
    imie: string;
    nazwisko: string;
  }>;
};

export type TaskStatusId = "todo" | "in-progress" | "completed";
export type TaskStatusLabel = "Do zrobienia" | "W trakcie" | "Ukonczone";

export const TASK_STATUS_LABELS: Record<TaskStatusId, TaskStatusLabel> = {
  todo: "Do zrobienia",
  "in-progress": "W trakcie",
  completed: "Ukonczone",
};

const normalizeStatusValue = (status?: string | null) =>
  (status || "").toLowerCase().trim();

export const getTaskStatusId = (status?: string | null): TaskStatusId => {
  const normalized = normalizeStatusValue(status);

  if (normalized.includes("progress") || normalized.includes("trak")) {
    return "in-progress";
  }

  if (normalized.includes("compl") || normalized.startsWith("uk")) {
    return "completed";
  }

  return "todo";
};

export const getTaskStatusLabel = (status?: string | null): TaskStatusLabel =>
  TASK_STATUS_LABELS[getTaskStatusId(status)];

export const getTaskCompletedAt = (task: TaskItem) =>
  task.dataZakonczenia || task.data_zakonczenia || null;

export const mapTaskFromApi = (task: TaskItem): TaskItem => ({
  ...task,
  status: getTaskStatusLabel(task.status),
});

export const formatTaskDate = (value?: string | null) => {
  if (!value) {
    return "Brak danych";
  }

  const date = new Date(value);

  if (Number.isNaN(date.getTime())) {
    return "Brak danych";
  }

  return new Intl.DateTimeFormat("pl-PL", {
    day: "2-digit",
    month: "2-digit",
    year: "numeric",
    hour: "2-digit",
    minute: "2-digit",
  }).format(date);
};

export const getPriorityLabel = (priority?: number | null) => {
  if (priority === 3) {
    return "Wysoki";
  }

  if (priority === 2) {
    return "Sredni";
  }

  return "Niski";
};

export const getPriorityTone = (priority?: number | null) => {
  if (priority === 3) {
    return "bg-red-500/20 text-red-100 border-red-500/40";
  }

  if (priority === 2) {
    return "bg-amber-500/20 text-amber-100 border-amber-500/40";
  }

  return "bg-emerald-500/20 text-emerald-100 border-emerald-500/40";
};

export const getTaskSearchText = (task: TaskItem) =>
  [task.tytul, task.opis, getTaskStatusLabel(task.status)]
    .filter(Boolean)
    .join(" ")
    .toLowerCase();
