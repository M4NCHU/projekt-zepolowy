import { FC } from "react";
import { ArrowLeft, AlertTriangle, ShieldAlert, ShieldCheck } from "lucide-react";
import { Link, useParams } from "react-router-dom";
import ProjectLayout from "../../components/Layout/ProjectLayout";

interface RisksProps {}

const riskStats = [
  { label: "Wszystkie ryzyka", value: "5", icon: <AlertTriangle size={18} /> },
  { label: "Wysokie", value: "2", icon: <ShieldAlert size={18} /> },
  { label: "Opanowane", value: "2", icon: <ShieldCheck size={18} /> },
];

const risks = [
  {
    title: "Brak pelnych danych z backendu do prezentacji",
    level: "Wysokie",
    owner: "Backend",
    status: "W trakcie monitorowania",
    impact: "Moze ograniczyc liczbe ekranow gotowych na demo.",
    action:
      "Dodano dane pokazowe na wybranych zakladkach, aby prezentacja byla stabilna.",
  },
  {
    title: "Niespojne kodowanie polskich znakow",
    level: "Srednie",
    owner: "Frontend",
    status: "Czesciowo opanowane",
    impact: "Czesc etykiet moze wygladac mniej estetycznie na screenach.",
    action:
      "Nowe widoki sa tworzone ASCII-safe, a starsze beda sukcesywnie czyszczone.",
  },
  {
    title: "Zbyt malo czasu na dopracowanie testow",
    level: "Wysokie",
    owner: "QA",
    status: "Otwarte",
    impact: "Mozliwe bledy podczas prezentacji live.",
    action:
      "Przygotowano konkretne flow demo i wybrano najstabilniejsze widoki do pokazania.",
  },
  {
    title: "Zmiany w wymaganiach tuz przed oddaniem",
    level: "Niskie",
    owner: "Zespol",
    status: "Opanowane",
    impact: "Ryzyko rozjazdu zakresu z tym, co zostanie pokazane.",
    action:
      "Zakres prezentacji zostal zamkniety do kluczowych modulow: zadania, raporty, nowe zakladki.",
  },
  {
    title: "Problemy z uruchomieniem zaleznosci na innym komputerze",
    level: "Srednie",
    owner: "DevOps",
    status: "W obserwacji",
    impact: "Potencjalny problem przy demie poza glownym srodowiskiem.",
    action:
      "Warto przygotowac screenshoty oraz nagrany fallback pokazujacy najwazniejsze widoki.",
  },
];

const Risks: FC<RisksProps> = () => {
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
          <h1 className="text-xl font-semibold">Ryzyka projektu</h1>
        </div>

        <div className="flex flex-col grow py-2 gap-4">
          <div className="grid grid-cols-1 md:grid-cols-3 gap-4 px-4">
            {riskStats.map((stat) => (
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
              <h2 className="text-2xl font-semibold mb-4">Rejestr ryzyk</h2>
              <div className="flex flex-col gap-4">
                {risks.map((risk) => (
                  <div key={risk.title} className="bg-green-900 rounded-lg p-4">
                    <div className="flex flex-col lg:flex-row lg:items-start lg:justify-between gap-4">
                      <div className="max-w-3xl">
                        <div className="flex flex-row items-center gap-3 mb-2">
                          <span className="text-xs rounded-full border border-green-700 px-3 py-1">
                            {risk.level}
                          </span>
                          <span className="text-sm text-gray-300">
                            Wlasciciel: {risk.owner}
                          </span>
                        </div>
                        <h3 className="font-semibold text-lg">{risk.title}</h3>
                        <p className="text-sm text-gray-300 mt-2">
                          {risk.impact}
                        </p>
                      </div>
                      <div className="min-w-[16rem]">
                        <p className="text-sm text-gray-300">
                          Status: {risk.status}
                        </p>
                        <div className="mt-3 bg-green-950 rounded-lg p-3">
                          <p className="text-sm">{risk.action}</p>
                        </div>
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

export default Risks;
