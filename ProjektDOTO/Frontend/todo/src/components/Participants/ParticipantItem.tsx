import { FC } from "react";
import { BsThreeDots, BsTrash } from "react-icons/bs";
import { CgDetailsMore } from "react-icons/cg";
import { Uzytkownik } from "../../types/UzytkownikTypes";

interface ParticipantItemProps {
  participant: Uzytkownik;
}

const ParticipantItem: FC<ParticipantItemProps> = ({ participant }) => {
  return (
    <div className="bg-green-900 p-4 rounded-lg flex flex-row items-center justify-between">
      <div>{participant.imie}</div>
      <div className="flex flex-row items-center gap-2">
        <button className="rounded-full hover:bg-green-950 p-2">
          <BsThreeDots />
        </button>
      </div>
    </div>
  );
};

export default ParticipantItem;
