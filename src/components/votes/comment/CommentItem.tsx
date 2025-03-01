import { CommentModel } from "@/models/vote/CommentModel"
import { useRouter } from "next/navigation";
import React from "react";
import CommentService from "@/service/CommentService";
import { useMe } from "@/hooks/useMe";
import Link from "next/link";
import MenuConfig from "@/config/MenuConfig";


export const CommentItem = (props: {
    comment: CommentModel;
}) => {
    const TAG = 'CommentItem:'
    const router = useRouter();
    const { me } = useMe();
    const [like, set_like] = React.useState(props.comment.attrs.like || 'N');
    const [likeCount, set_likeCount] = React.useState(props.comment.attrs.likeCount || 0);
    const [loginAsk, set_loginAsk] = React.useState(false);
    const handleLike = async () => {
        const ftag = `${TAG}handleLike(),`;
        try {
            if (!me) {
                set_loginAsk(true);
                return;
            }
            props.comment.attrs.like = props.comment.attrs.like === 'Y' ? 'N' : 'Y';
            const res = await CommentService.inst.comment_like(props.comment.objectId, props.comment.attrs.like);
            console.log(ftag, 'res=', res);
            if (res) {
                set_like(props.comment.attrs.like);
                set_likeCount(res.attrs.likeCount);
            }
        } catch (err) {
            console.log(ftag, { err });
        }
    }

    return (
        <div className="flex flex-col gap-3">
            <div className="flex gap-3">
                <Link href={`${MenuConfig.Cfg.users.children.detail.path}/${props.comment.attrs.creatorIdx}`}>
                    <div
                        className="relative w-10 h-10 rounded-full overflow-hidden bg-gray-100 flex-shrink-0 cursor-pointer hover:opacity-80 transition-opacity"
                    // onClick={() => router.push(`/client/profile/${props.comment.attrs.creatorIdx}`)}
                    >
                        <img
                            src={props.comment?.creator?.avatar}
                            alt="Profile"
                            className="w-full h-full object-cover"
                        />
                    </div>
                </Link>
                <div className="flex-1">
                    <div className="flex items-center gap-2 mb-1">
                        <Link href={`${MenuConfig.Cfg.users.children.detail.path}/${props.comment.attrs.creatorIdx}`}>
                            <span
                                className="font-medium cursor-pointer hover:text-blue-600 transition-colors"
                            >
                                {props.comment.creator?.attrs?.nickname}
                            </span>
                        </Link>
                        <span className="text-sm text-gray-500">
                            {props.comment.getColumnValue('ago')} 전
                        </span>
                        <div className="ml-auto">

                        </div>
                    </div>
                    <p className="text-gray-900">{props.comment.attrs?.data?.content}</p>
                    <div className="flex items-center gap-4 mt-2">
                        <button
                            onClick={handleLike}
                            className="flex items-center gap-1 text-gray-500 hover:text-gray-700"
                        >
                            <svg
                                className="w-4 h-4"
                                fill={like === 'Y' ? "currentColor" : "none"}
                                stroke="currentColor"
                                viewBox="0 0 24 24"
                            >
                                <path
                                    strokeLinecap="round"
                                    strokeLinejoin="round"
                                    strokeWidth="2"
                                    d="M4.318 6.318a4.5 4.5 0 000 6.364L12 20.364l7.682-7.682a4.5 4.5 0 00-6.364-6.364L12 7.636l-1.318-1.318a4.5 4.5 0 00-6.364 0z"
                                />
                            </svg>
                            <span className="text-sm">{likeCount}</span>
                        </button>

                    </div>
                </div>
            </div>
        </div>
    )
}