import { FC } from "react";
import Logo from "../../assets/images/logo.png";
import { IoLogInOutline, IoLogOut } from "react-icons/io5";
import { useSidebar } from "../../context/SidebarContext";
import { FaBars } from "react-icons/fa";
import { Link } from "react-router-dom";
import { useAuth } from "../../context/UserContext";
import { CgLogOut } from "react-icons/cg";

interface NavigationProps {}

const Navigation: FC<NavigationProps> = ({}) => {
  const { isSidebarOpen, toggleSidebar } = useSidebar();
  const { user, logout } = useAuth();

  return (
    <nav className="h-[4rem] fixed bg-green-950 w-full flex items-center ">
      <div className="container flex justify-between">
        <div className="nav-left flex gap-4 md:gap-12">
          <Link to="/" className="nav-logo flex flex-row items-center gap-2">
            <div className="relative">
              <img src={Logo} alt="" className="object-contain w-8 h-8" />
            </div>
            <h1 className="text-white font-bold text-2xl hidden md:block">
              To-Do
            </h1>
          </Link>

          <ul className="nav-links flex flex-row gap-4 items-center text-white">
            <li>
              <Link
                to="/projects"
                className="px-4 py-2 flex flex-row items-center justify-center text-base text-white bg-[#0e1c1d] hover:bg-[#0e1c2e]  rounded-lg"
              >
                Projekty
              </Link>
            </li>
          </ul>
        </div>
        <div className="nav-button flex gap-4">
          {user ? (
            <>
              <Link
                to="/login"
                className="px-3 py-2 flex flex-row gap-2 items-center justify-center text-base text-white bg-[#285255] hover:bg-[#0e1c2e]  rounded-lg"
              >
                <p className="hidden md:block">{user.sub}</p>
              </Link>
              <button
                onClick={logout}
                className="flex px-3 py-2 mr-4 flex-row gap-2 items-center justify-center text-base text-white bg-[#612a37] hover:bg-[#7c3042] rounded-lg"
              >
                <CgLogOut />
              </button>
            </>
          ) : (
            <Link
              to="/login"
              className="px-3 py-2 flex flex-row gap-2 items-center justify-center text-base text-white bg-[#285255] hover:bg-[#0e1c2e]  rounded-lg"
            >
              <IoLogInOutline className="text-xl" />
              <p className="hidden md:block">Zaloguj się</p>
            </Link>
          )}

          <button
            onClick={toggleSidebar}
            className="flex px-3 py-2 mr-4 lg:hidden flex-row gap-2 items-center justify-center text-base text-white bg-[#285255] hover:bg-[#0e1c2e] rounded-lg"
          >
            <FaBars />
          </button>
        </div>
      </div>
    </nav>
  );
};

export default Navigation;
