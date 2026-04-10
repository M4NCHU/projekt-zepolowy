import { FC } from "react";
import { Link } from "react-router-dom";

interface SidebarLinkProps {
  link: string;
  text: string;
  icon?: React.ReactNode;
}

const SidebarLink: FC<SidebarLinkProps> = ({ link, text, icon }) => {
  return (
    <Link
      to={link}
      className="w-full px-2 py-4 text-gray-200 hover:bg-green-900 rounded-lg"
    >
      <li className="flex flex-row gap-2 items-center">
        <span className="text-xl">{icon}</span>
        <p>{text}</p>
      </li>
    </Link>
  );
};

export default SidebarLink;
