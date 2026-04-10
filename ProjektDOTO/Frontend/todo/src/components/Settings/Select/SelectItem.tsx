import { FC } from "react";

interface SelectItemProps {
  children: React.ReactNode;
}

const SelectItem: FC<SelectItemProps> = ({ children }) => {
  return (
    <select className="bg-green-900 text-white p-2 rounded-lg hover:bg-green-700 focus:bg-green-700 focus:outline-none border-none cursor-pointer ">
      {children}
    </select>
  );
};

export default SelectItem;
