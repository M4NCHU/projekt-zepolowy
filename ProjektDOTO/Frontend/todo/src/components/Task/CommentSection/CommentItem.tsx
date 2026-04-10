import { FC } from "react";

interface CommentItemProps {
  comment: any;
}

const CommentItem: FC<CommentItemProps> = ({ comment }) => {
  return (
    <div className="bg-green-800 p-2 rounded-lg flex flex-col gap-2 px-4">
      <div className="comment-info flex gap-2 text-gray-400">
        <span className="text-xs text-gray-300">uzytkownik1</span>
        <span className="text-xs ">-</span>
        <span className="text-xs ">20/04/2020</span>
      </div>
      <div className="comment-content">
        <p>{comment.komentarz}</p>
      </div>
    </div>
  );
};

export default CommentItem;
