import { useState } from "react";

interface EditableDescription {
  isEditing: boolean;
  description: string;
  handleEdit: () => void;
  handleSave: (newDescription: string) => void;
}

const useEditableDescription = (): EditableDescription => {
  const [isEditing, setIsEditing] = useState<boolean>(false);
  const [description, setDescription] = useState<string>("Lorem ipsum...");

  const handleEdit = (): void => {
    setIsEditing(true);
  };

  const handleSave = (newDescription: string): void => {
    setDescription(newDescription);
    setIsEditing(false);
  };

  return { isEditing, description, handleEdit, handleSave };
};

export default useEditableDescription;
