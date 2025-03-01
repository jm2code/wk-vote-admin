import { VoteOption } from "@/models/vote/VoteOption";
import { Heart } from "lucide-react";
import { useState } from "react";
import { LikeButton } from "./LikeButton";
import Image from "next/image";
import { Tooltip } from "@mui/material";
import { VoteModel } from "@/models/vote/VoteModel";

export function VoteImageCard(props: {
  opt: VoteOption;
  voteModel: VoteModel;
  onLike: () => void;
  allowImageClick?: boolean;
}) {
  const isSelected = props.opt.votedByMe === "Y";
  const [isLikeHovered, setIsLikeHovered] = useState(false);

  return (
    <div className="flex flex-col gap-2">
      <div
        className={`aspect-square ${
          props.opt.votedByMe === "Y" ? "ring-2 ring-black" : "border"
        } rounded-[8px] overflow-hidden`}
      >
        <div
          className={`flex w-full ${
            props.opt.frPhoto ? "aspect-[1.5]" : "h-[183px]"
          } relative group overflow-hidden
            ${props.allowImageClick ? "cursor-pointer" : ""}`}
          style={{
            backgroundImage: props.opt.frPhoto
              ? `url(${props.opt.frPhoto.fileUrl})`
              : "none",
            backgroundColor: props.opt.frPhoto ? "lightgray" : "#f3f4f6",
            backgroundPosition: "50%",
            backgroundSize: "cover",
            backgroundRepeat: "no-repeat",
            backgroundClip: "padding-box",
          }}
          onClick={props.allowImageClick ? props.onLike : undefined}
        >
          {!props.opt.frPhoto && (
            <div
              className="absolute inset-0 pt-[45px] px-4 flex flex-col"
              style={{
                backgroundImage: `url(/images/${props.opt.attrs.background}.png)`,
                backgroundSize: "cover",
              }}
            >
              <Tooltip title={props.opt.attrs.title}>
                <p className="text-black text-[18px] font-[600] leading-[20px] font-poppins line-clamp-2 mb-2">
                  {props.opt.attrs.title}
                </p>
              </Tooltip>
              <Tooltip title={props.opt.attrs.text}>
                <p className="text-[#808080] text-[16px] font-[400] leading-[20px] font-poppins line-clamp-3">
                  {props.opt.attrs.text}
                </p>
              </Tooltip>
            </div>
          )}
          {props.opt.frPhoto && props.allowImageClick && isLikeHovered && (
            <div className="absolute inset-0 bg-black bg-opacity-20 transition-all flex items-center justify-center">
              <div className="transition-all transform scale-100">
                <Heart className="w-14 h-14 text-red-500" fill="#ef4444" />
              </div>
            </div>
          )}
          {props.opt.frPhoto && props.allowImageClick && !isLikeHovered && (
            <div className="absolute inset-0 bg-black bg-opacity-0 group-hover:bg-opacity-20 transition-all flex items-center justify-center">
              <div className="opacity-0 group-hover:opacity-100 transition-all transform scale-95 group-hover:scale-100">
                <Heart className="w-14 h-14 text-red-500" fill="#ef4444" />
              </div>
            </div>
          )}
        </div>
        {props.opt.frPhoto && (
          <div className="py-1 px-3 h-[35%]">
            <Tooltip title={props.opt.attrs.title}>
              <p className="text-black text-[16px] font-[600] leading-[24px] font-poppins line-clamp-1">
                {props.opt.attrs.title}
              </p>
            </Tooltip>
            <Tooltip title={props.opt.attrs.text}>
              <p className="text-[#808080] text-[16px] font-[400] leading-[20px] font-poppins mt-1 line-clamp-1">
                {props.opt.attrs.text}
              </p>
            </Tooltip>
          </div>
        )}
      </div>
      <div
        className="flex items-center gap-1"
        onMouseEnter={() => setIsLikeHovered(true)}
        onMouseLeave={() => setIsLikeHovered(false)}
      >
        <LikeButton
          opt={props.opt}
          voteModel={props.voteModel}
          toggleVote={props.onLike}
          isSelected={isSelected}
        />
      </div>
    </div>
  );
}
