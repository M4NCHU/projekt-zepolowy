import { FC } from "react";

interface ActionButtonProps {
  icon: React.ReactNode;
}

const ActionButton: FC<ActionButtonProps> = ({ icon }) => {
  return (
    <button className="text-2xl hover:bg-green-900 p-1 rounded-full">
      {icon}
    </button>
  );
};

export default ActionButton;
