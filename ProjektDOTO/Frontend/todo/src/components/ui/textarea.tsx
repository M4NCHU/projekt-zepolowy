import { FC, ChangeEvent } from "react";

interface TextareaProps
  extends React.TextareaHTMLAttributes<HTMLTextAreaElement> {
  label?: string;
  onChange?: (event: ChangeEvent<HTMLTextAreaElement>) => void;
}

const Textarea: FC<TextareaProps> = ({ label, onChange, ...inputProps }) => {
  return (
    <div className="flex flex-col gap-1 py-2">
      {label && <label className="font-semibold">{label}</label>}
      <textarea
        className="bg-green-100 rounded-lg p-2 text-black"
        {...inputProps}
        onChange={onChange}
      />
    </div>
  );
};

export default Textarea;
