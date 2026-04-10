import { FC, useEffect, useState } from "react";
import Input from "../../ui/input";
import CommentItem from "./CommentItem";
import CommentModal from "../../Modals/Comment/CommentModal";
import axios from "axios";
import { useParams } from "react-router-dom";

interface CommentSectionProps {}

const CommentSection: FC<CommentSectionProps> = ({}) => {
  const [Reports, setReports] = useState<any>([]);
  const { task } = useParams<{ task: string }>();

  useEffect(() => {
    axios({
      method: "get",
      url: `http://localhost:8080/comment/getcomment/${task}`,
    })
      .then(function (response) {
        console.log(response.data);
        setReports(response.data);
      })
      .catch((error) => {
        console.error("Error fetching Reports:", error);
      });
  }, []);

  return (
    <div className="w-full md:w-2/5 flex flex-col gap-2">
      <div className="border-b-[1px] bg-green-900 border-green-900 block md:hidden"></div>

      <div className="hidden md:block">
        <h2 className="font-semibold">Dyskusja</h2>
      </div>

      <div className="grow bg-green-900 rounded-lg h-1 w-full p-2 md:flex flex-col gap-2 overflow-y-auto hidden">
        {Reports &&
          Reports.map((c: Comment, i: number) => (
            <CommentItem key={i} comment={c} />
          ))}{" "}
      </div>

      <CommentModal />
    </div>
  );
};

export default CommentSection;
