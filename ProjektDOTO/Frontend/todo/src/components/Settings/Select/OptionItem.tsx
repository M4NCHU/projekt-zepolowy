import { FC } from "react";

interface OptionItemProps {
  value: string;
  children: React.ReactNode;
}

const OptionItem: FC<OptionItemProps> = ({ value, children }) => {
  return (
    <option
      value={value}
      className=" text-white p-2 rounded-lg hover:bg-green-700 hover:text-green-500 focus:bg-green-700 focus:outline-none border-none"
    >
      {children}
    </option>
  );
};

export default OptionItem;
