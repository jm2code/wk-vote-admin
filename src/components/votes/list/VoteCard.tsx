import { Eye, MessageSquare, Pencil, Info } from "lucide-react";
import { useState } from "react";
import Image from "next/image";
import { usePathname, useRouter } from "next/navigation";
import { VoteModel } from "@/models/vote/VoteModel";
import { VoteImageCard } from "./VoteImageCard";
import ApiService from "@/service/api.service";
import VoteService from "@/service/VoteService";
import { useSnackbar } from "@/provider/snackbar.provider";
import Link from "next/link";
import MenuConfig from "@/config/MenuConfig";
// import { VoteInfoIcon } from "./VoteInfoIcon";

export function VoteCard(props: { voteModel: VoteModel }) {
  const TAG = "VoteCard:";
  const pathname = usePathname();
  const router = useRouter();
  const [selectedOption, setSelectedOption] = useState<"L" | "R" | undefined>(
    props.voteModel.attrs.me
  );
  const [opt1, set_opt1] = useState(props.voteModel.opt1);
  const [opt2, set_opt2] = useState(props.voteModel.opt2);
  const sb = useSnackbar();

  const handleCardClick = () => {
    router.push(`${pathname}/${props.voteModel.objectId}`);
  };


  // console.log(TAG, 'voteModel=', props.voteModel);
  return (
    <div className="flex w-full max-w-[354px] py-[18px] flex-col items-center gap-[18px]"

    >
      <div
        className="flex items-start gap-3 w-full cursor-pointer"
      // onClick={handleCardClick}
      >
        <Link href={`${MenuConfig.Cfg.users.children.detail.path}/${props.voteModel.attrs.creatorIdx}`}>
          <div
            className="relative w-[40px] h-[40px] md:w-[45px] md:h-[45px] rounded-full overflow-hidden bg-muted flex-shrink-0 cursor-pointer hover:opacity-80 transition-opacity"
          // onClick={handleProfileClick}
          >
            <Image
              src={props.voteModel.creatorPhoto}
              alt="Profile"
              width={45}
              height={45}
              className="w-full h-full object-cover"
            />
          </div>
        </Link>
        <div className="flex-1">
          <div className="flex items-center justify-between">
            <h3 className="text-[#1F2937] font-noto text-[18px] font-bold leading-[26px] pt-[2px] line-clamp-1 flex-1">
              {props.voteModel.attrs.title}
            </h3>
            {/* <VoteInfoIcon voteModel={props.voteModel} /> */}
          </div>
          <div className="flex items-center gap-1 text-[#B3B3B3] text-sm">
            <span
              className="cursor-pointer hover:text-black transition-colors"
            >
              {props.voteModel.creator?.attrs.nickname || "닉네임"}
            </span>
            <div className="flex items-center gap-4 ml-auto">
              <div className="flex items-center gap-1">
                {/* <Info className="w-4 h-4" /> */}
              </div>
              <div className="flex items-center gap-1">
                <Eye className="w-4 h-4" />
                <span>{props.voteModel.viewCount}</span>
              </div>
            </div>

            <div className="flex items-center gap-1">
              <span>• {props.voteModel.agoStart} 전</span>
            </div>
          </div>
        </div>
      </div>
      <Link href={`${MenuConfig.Cfg.votes.children.detail.path}/${props.voteModel.objectId}`}>
        <div className="w-full cursor-pointer" onClick={handleCardClick}>
          <div className="grid grid-cols-2 gap-4 w-full"
          style={{
            minWidth: '320px'
          }}
          >
            <VoteImageCard
              opt={opt1}
              voteModel={props.voteModel}
              onLike={() => {
                // handleLike("L");
              }}
            />
            <VoteImageCard
              opt={opt2}
              voteModel={props.voteModel}
              onLike={() => {
                // handleLike("R");
              }}
            />
          </div>
        </div>
      </Link>
    </div>
  );
}
