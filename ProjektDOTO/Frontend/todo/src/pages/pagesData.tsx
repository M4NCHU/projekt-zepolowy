import { routerType } from "../types/Router";
import Activity from "./Activity/Activity";
import Login from "./Auth/Login";
import Home from "./Home/Home";
import Landing from "./Landing/Landing";
import Milestones from "./Milestones/Milestones";
import Participants from "./Participants/Participants";
import Priorities from "./Priorities/Priorities";
import Project from "./Project/Project";
import Projects from "./Projects/Projects";
import Reports from "./Reports/Reports";
import Risks from "./Risks/Risks";
import Schedule from "./Schedule/Schedule";
import Task from "./Task/Task";

const pagesData: routerType[] = [
  {
    path: "",
    element: <Landing />,
    title: "home",
    isProtected: false,
  },

  {
    path: "/landing",
    element: <Landing />,
    title: "landing",
    isProtected: false,
  },
  {
    path: "/projects",
    element: <Projects />,
    title: "Projects list",
    isProtected: true,
  },
  {
    path: "/project/:id",
    element: <Project />,
    title: "Project",
    isProtected: true,
  },

  {
    path: "/project/:id/task/:task",
    element: <Task />,
    title: "Task",
    isProtected: true,
  },

  {
    path: "/project/:id/reports",
    element: <Reports />,
    title: "Task",
    isProtected: true,
  },
  {
    path: "/project/:id/schedule",
    element: <Schedule />,
    title: "Schedule",
    isProtected: true,
  },
  {
    path: "/project/:id/priorities",
    element: <Priorities />,
    title: "Priorities",
    isProtected: true,
  },
  {
    path: "/project/:id/milestones",
    element: <Milestones />,
    title: "Milestones",
    isProtected: true,
  },
  {
    path: "/project/:id/activity",
    element: <Activity />,
    title: "Activity",
    isProtected: true,
  },
  {
    path: "/project/:id/risks",
    element: <Risks />,
    title: "Risks",
    isProtected: true,
  },

  {
    path: "/project/:id/participants",
    element: <Participants />,
    title: "Task",
    isProtected: true,
  },
  {
    path: "/login",
    element: <Login />,
    title: "login",
    isProtected: false,
  },
];

export default pagesData;
