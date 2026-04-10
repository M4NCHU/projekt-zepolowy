import { FC } from "react";

interface SettingItemProps {
  children: React.ReactNode;
  label?: string;
  desc?: string;
}

const SettingItem: FC<SettingItemProps> = ({ label, desc, children }) => {
  return (
    <div className="flex flex-row items-center justify-between">
      <h4>
        <p className="text-lg font-semibold">{label}</p>
        <span className="text-sm text-gray-500">{desc}</span>
      </h4>

      {children}
    </div>
  );
};

export default SettingItem;
