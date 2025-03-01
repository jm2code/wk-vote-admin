import { useMe } from "@/hooks/useMe";
import { VoteOption } from "@/models/vote/VoteOption";
import { Heart } from "lucide-react";
import React, { useState } from "react";
import { VoteModel } from "@/models/vote/VoteModel";
import DateUtil from "@/util/DateUtil";

export const LikeButton = (props: {
  opt: VoteOption;
  voteModel: VoteModel;
  toggleVote: () => void;
  isSelected?: boolean;
  size?: "normal" | "large";
  onMouseEnter?: () => void;
  onMouseLeave?: () => void;
}) => {
  const TAG = "LikeButton:";

  const { me } = useMe();
  // const [likeCount, set_likeCount] = useState(props.opt.attrs.votedCount || 0);
  // const [votedByMe, set_votedByMe] = useState(props.opt.votedByMe || 'N');
  const [loginAsk, set_loginAsk] = React.useState(false);

  // console.log(TAG, { opt: props.opt });
  // console.log(TAG, { votedByMe: props.opt.votedByMe });

  const handleLike = async (e) => {
    // e.stopPropagation();
    // // e.preventDefault();
    // if (!me) {
    //   set_loginAsk(true);
    //   return;
    // }
    // props.toggleVote();
  };

  const votedCount = () => {
    if (props.voteModel.attrs.resultOpen === "endAt") {
      if (props.voteModel.attrs.tsVoteEnd) {
        const endAt = DateUtil.format(
          props.voteModel.attrs.tsVoteEnd,
          "YYYY.MM.DD HH시"
        );
        return `${endAt} 공개`;
      }
    }
    return props.opt.votedCount.toLocaleString();
  };

  return (
    <>
      <button
        className={`flex items-start gap-1 ${props.size === "large" ? "text-lg" : ""
          }`}
        onClick={handleLike}
        onMouseEnter={props.onMouseEnter}
        onMouseLeave={props.onMouseLeave}
      >
        <Heart
          className={`flex-shrink-0 ${props.size === "large" ? "w-7 h-7" : "w-5 h-5"
            } transition-colors ${props.isSelected ? "text-red-500" : "text-[#b3b3b3]"
            }`}
          fill={props.isSelected ? "#ef4444" : "none"}
        />
        <span
          className={`${props.size === "large"
              ? "text-lg text-left font-medium"
              : "text-[13px] md:text-[14px] text-left"
            } ${props.isSelected ? "text-red-500" : "text-[#b3b3b3]"}`}
        >
          {votedCount()}
        </span>
      </button>
    </>
  );
};
