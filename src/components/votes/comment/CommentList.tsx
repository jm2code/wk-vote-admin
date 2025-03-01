import React from "react";
import { useRouter } from "next/navigation";
import { useMe } from "@/hooks/useMe";
import { useVote } from "@/hooks/useVote";
import { useCommentList } from "@/hooks/useCommentList";
import QueryParams from "@/models/params/QueryParams";
import { CommentItem } from "./CommentItem";

interface Comment {
    id: string;
    userId: string;
    userName: string;
    content: string;
    createdAt: string;
    likes: number;
    isLiked: boolean;
}

export const CommentList = () => {
    const TAG = 'CommentAdd:';
    const router = useRouter();
    const { me } = useMe();
    const {
        voteModel,
    } = useVote();
    const {
        commentList,
        comment_list,
        qpResult,
    } = useCommentList();


    React.useEffect(() => {
        const qp = new QueryParams({
            modelIdx: voteModel.objectId
        })
        comment_list(qp);
    }, []);


    return (
        <div className="flex flex-col gap-6">
            <div className="flex justify-between items-center">
                <h3 className="text-base font-medium">댓글 {qpResult?.totalCount || 0}개</h3>
                <button className="text-sm text-gray-500 hover:text-gray-700">
                    최신순
                </button>
            </div>
            <div className="flex flex-col gap-6">
                {
                    commentList.map((comment) => (
                        <CommentItem key={comment.objectId} comment={comment} />
                    ))
                }
            </div>
        </div>
    )
}