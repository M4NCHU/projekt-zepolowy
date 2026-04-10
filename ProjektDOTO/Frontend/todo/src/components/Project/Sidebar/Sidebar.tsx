import { FC } from "react";
import { CiSettings } from "react-icons/ci";
import { AiOutlineWarning } from "react-icons/ai";
import SidebarLink from "./SidebarLink";
import { BsFlag } from "react-icons/bs";
import { GoGoal } from "react-icons/go";
import { MdOutlineTaskAlt } from "react-icons/md";
import { LuUsers } from "react-icons/lu";
import { MdOutlineCalendarMonth } from "react-icons/md";
import { RiPulseLine } from "react-icons/ri";
import { TbReportAnalytics } from "react-icons/tb";
import { useSidebar } from "../../../context/SidebarContext";
import CreateTaskModal from "../../Modals/Task/CreateTaskModal";
import { Projekt } from "../../../types/ProjektTypes";

interface SidebarProps {
  project: Projekt | undefined;
}

const Sidebar: FC<SidebarProps> = ({ project }) => {
  const { isSidebarOpen, toggleSidebar } = useSidebar();

  return (
    <>
      {isSidebarOpen && (
        <div
          className="fixed inset-0 bg-black bg-opacity-50 z-40 lg:hidden"
          onClick={toggleSidebar}
        ></div>
      )}
      <div
        className={`bg-green-950 p-4 w-[20rem] rounded-lg min-w-[20rem] h-full flex flex-col ${
          isSidebarOpen ? "fixed inset-0 z-50" : "fixed top-0 -left-full"
        } lg:relative lg:left-0 lg:min-w-[20rem] lg:max-w-[20rem] transition-all duration-300 ease-in-out`}
      >
        <div className="sidebar-header border-b-[1px] py-4 border-green-900 flex flex-row justify-between">
          <h1 className="text-white text-xl font-semibold">{project?.tytul}</h1>
          <div>
            <button
              className="hover:bg-green-900 p-1 rounded-full"
              onClick={toggleSidebar}
            >
              <CiSettings className="text-2xl text-white " />
            </button>
            <CreateTaskModal />
          </div>
        </div>
        <ul className="grow overflow-auto py-4 flex flex-col">
          <SidebarLink
            text="Zadania"
            link={`/project/${project?.idProjekt}`}
            icon={<MdOutlineTaskAlt />}
          />
          <SidebarLink
            text="Członkowie"
            link={`/project/${project?.idProjekt}/participants`}
            icon={<LuUsers />}
          />
          <SidebarLink
            text="Harmonogram"
            link={`/project/${project?.idProjekt}/schedule`}
            icon={<MdOutlineCalendarMonth />}
          />
          <SidebarLink
            text="Priorytety"
            link={`/project/${project?.idProjekt}/priorities`}
            icon={<BsFlag />}
          />
          <SidebarLink
            text="Kamienie milowe"
            link={`/project/${project?.idProjekt}/milestones`}
            icon={<GoGoal />}
          />
          <SidebarLink
            text="Aktywnosc"
            link={`/project/${project?.idProjekt}/activity`}
            icon={<RiPulseLine />}
          />
          <SidebarLink
            text="Ryzyka"
            link={`/project/${project?.idProjekt}/risks`}
            icon={<AiOutlineWarning />}
          />
          <SidebarLink
            text="Raport"
            link={`/project/${project?.idProjekt}/reports`}
            icon={<TbReportAnalytics />}
          />
        </ul>
        <div className="sidebar-footer border-t-[1px] py-4 border-green-900"></div>
      </div>
    </>
  );
};

export default Sidebar;
