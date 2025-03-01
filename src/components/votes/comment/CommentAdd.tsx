import { useCommentList } from "@/hooks/useCommentList";
import { useMe } from "@/hooks/useMe";
import { useVote } from "@/hooks/useVote";
import QueryParams from "@/models/params/QueryParams";
import { CommentModel } from "@/models/vote/CommentModel";
import CommentService from "@/service/CommentService";
import { useRouter } from "next/navigation";
import React from "react";


export const CommentAdd = () => {
    const TAG = 'CommentAdd:';
    const router = useRouter();
    const { me } = useMe();
    const {
        voteModel,
    } = useVote();
    const {
        commentList,
        comment_list,
    } = useCommentList();

    const [content, set_content] = React.useState('');

    const onSubmit = async () => {
        const ftag = `${TAG}onSubmit(),`;
        try {
            if (!content) {
                console.log(ftag, 'no content');
                return;
            }
            if (!voteModel) {
                console.log(ftag, 'no voteModel');
                return;
            }
            const m = new CommentModel({
                modelIdx: voteModel.objectId,
                data: {
                    content: content,
                }
            });
            const res = await CommentService.inst.comment_create(m);
            console.log(ftag, 'res=', res);
            if (res) {
                comment_list(new QueryParams({ modelIdx: voteModel.objectId }));
                set_content('');
            }
        } catch (err) {
            console.log(ftag, { err });
        }
    }

    if (!me) {
        return null;
    }

    return (
        <div className="flex gap-3 mb-6 mt-20">
            <div
                className="relative w-10 h-10 rounded-full overflow-hidden bg-gray-100 flex-shrink-0 cursor-pointer hover:opacity-80 transition-opacity"
                onClick={() =>
                    me?.objectId && router.push(`/client/profile/${me.objectId}`)
                }
            >
                <img
                    src={me ? me.avatar : '/icons/profile.svg'}
                    alt="Profile"
                    className="w-full h-full object-cover"
                />
            </div>
            <div className="flex-1">
                <textarea
                    value={content}
                    className="w-full p-3 border border-gray-200 rounded-lg resize-none focus:outline-none focus:ring-1 focus:ring-blue-400 text-sm"
                    placeholder="댓글을 입력해 보세요"
                    rows={1}
                    onChange={(e) => set_content(e.target.value)}
                />
                <div className="flex justify-end mt-2">
                    <button
                        onClick={onSubmit}
                        className="px-4 py-2 bg-[#4B96F8] text-white text-sm rounded-lg hover:bg-blue-500 transition-colors">
                        게시하기
                    </button>
                </div>
            </div>
        </div>
    )
}