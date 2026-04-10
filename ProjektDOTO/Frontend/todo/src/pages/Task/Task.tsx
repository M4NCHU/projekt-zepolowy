import { FC, useEffect, useRef, useState } from "react";
import ProjectLayout from "../../components/Layout/ProjectLayout";
import Input from "../../components/ui/input";
import { ArrowLeft } from "lucide-react";
import CommentSection from "../../components/Task/CommentSection/CommentSection";
import SettingItem from "../../components/Settings/SettingItem";
import SelectItem from "../../components/Settings/Select/SelectItem";
import OptionItem from "../../components/Settings/Select/OptionItem";
import useEditableDescription from "../../hooks/useEditableDescription";
import { FaPen } from "react-icons/fa";
import { MdCheck } from "react-icons/md";
import { Link } from "react-router-dom";

interface TaskProps {}

const Task: FC<TaskProps> = ({}) => {
  const { isEditing, description, handleEdit, handleSave } =
    useEditableDescription();
  const [editedDescription, setEditedDescription] = useState(description);

  const textareaRef = useRef<HTMLTextAreaElement>(null);

  useEffect(() => {
    const handleClickOutside = (event: MouseEvent) => {
      if (
        isEditing &&
        textareaRef.current &&
        !textareaRef.current.contains(event.target as Node)
      ) {
        handleSave(editedDescription);
      }
    };

    document.addEventListener("mousedown", handleClickOutside);

    return () => {
      document.removeEventListener("mousedown", handleClickOutside);
    };
  }, [isEditing, editedDescription, handleSave]);

  return (
    <ProjectLayout>
      <div className="p-2  text-white grow rounded-lg overflow-x-auto overflow-y-hidden flex flex-col gap-2">
        <div className="border-b-[1px] border-green-950 py-4 flex flex-row items-center gap-2">
          <Link to="/project/1" className="flex flex-row items-center gap-2">
            <ArrowLeft />
            Wróć do projektu
          </Link>
          <span>/</span>
          <h1 className="text-xl font-semibold">Task 1</h1>
        </div>
        <div className="flex flex-col grow md:flex-row py-2 gap-2">
          <div className=" w-full grow md:w-3/5 flex flex-col px-4 gap-2">
            <div className="mb-4">
              <h2 className="font-semibold">Szczegóły zadania</h2>
            </div>
            <div className="task-details flex flex-col grow gap-6 overflow-y-auto h-[40rem]">
              <div className="flex flex-row justify-between ">
                <div className="flex flex-col ">
                  <h2 className="">Opis</h2>
                  {isEditing ? (
                    <div className="relative">
                      <textarea
                        ref={textareaRef}
                        className="bg-green-800 p-2 rounded-lg w-full"
                        value={editedDescription}
                        onChange={(e) => setEditedDescription(e.target.value)}
                        onBlur={() => handleSave(editedDescription)}
                      />
                      <button
                        onClick={() => handleSave(editedDescription)}
                        className="absolute bottom-2 right-2 p-2 rounded-full bg-green-950"
                      >
                        <MdCheck />
                      </button>
                    </div>
                  ) : (
                    <p>{description}</p>
                  )}
                </div>

                {!isEditing && (
                  <button
                    onClick={handleEdit}
                    className="p-4 rounded-full bg-green-950"
                  >
                    <FaPen />
                  </button>
                )}
              </div>
            </div>
          </div>

          {/* Comment section */}
          <CommentSection />
        </div>
      </div>
    </ProjectLayout>
  );
};

export default Task;
