import { FC, ChangeEvent } from "react";

interface InputProps extends React.InputHTMLAttributes<HTMLInputElement> {
  label?: string;
  onChange?: (event: ChangeEvent<HTMLInputElement>) => void;
}

const Input: FC<InputProps> = ({ label, onChange, ...inputProps }) => {
  return (
    <div className="flex flex-col gap-1 py-2">
      {label && <label className="font-semibold">{label}</label>}
      <input
        className="bg-green-100 rounded-lg p-2 text-black"
        {...inputProps}
        onChange={onChange}
      />
    </div>
  );
};

export default Input;
