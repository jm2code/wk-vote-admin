import ApiService from "./api.service";
import QueryParams from "@/models/params/QueryParams";
import { CommentModel } from "@/models/vote/CommentModel";


//////////
export default class CommentService {
    //////////
    private static _instance: CommentService;
    public static get inst() {
        return this._instance || (this._instance = new CommentService());
    }
    //////////


    async comment_create(model: CommentModel): Promise<CommentModel> {
        const ftag = `vote_create(),`;
        try {
            const res = await ApiService.inst.reqCommentCmd('comment_create', model.attrs);
            // console.log(ftag, 'res=', res);
            if (res.error) {
                ApiService.inst.notifyError(res);
                return;
            }
            if (res.result) {
                const m = new CommentModel(res.result);
                return m;
            }
        } catch (err) {
            console.log(ftag, "err: ", err);
        }
    }

    async comment_like(commentIdx: string, like: 'Y' | 'N'): Promise<CommentModel> {
        const ftag = `comment_like(),`;
        try {
            const res = await ApiService.inst.reqCommentCmd('comment_like', {
                commentIdx: commentIdx,
                like: like,
            });
            // console.log(ftag, 'res=', res);
            if (res.error) {
                ApiService.inst.notifyError(res);
                return;
            }
            if (res.result) {
                const m = new CommentModel(res.result);
                return m;
            }
        } catch (err) {
            console.log(ftag, "err: ", err);
        }
    }

    // async vote_delete(objectId: string): Promise<VoteModel> {
    //     const ftag = `vote_delete(${objectId}),`;
    //     try {
    //         const res = await ApiService.inst.reqVoteCmd('vote_delete', {
    //             objectId: objectId,
    //         });
    //         // console.log(ftag, 'res=', res);
    //         if (res.error) {
    //             ApiService.inst.notifyError(res);
    //             return;
    //         }
    //         if (res.result) {
    //             // const m = new VoteModel(res.result);
    //             return res.result;
    //         }
    //     } catch (err) {
    //         console.log(ftag, "err: ", err);
    //     }
    // }

    async comment_get(objectId: string): Promise<CommentModel> {
        const ftag = `comment_get(${objectId}),`;
        try {
            const res = await ApiService.inst.reqCommentCmd('comment_get', {
                objectId: objectId,
            });
            // console.log(ftag, 'res=', res);
            if (res.error) {
                ApiService.inst.notifyError(res);
                return;
            }
            if (res.result) {
                const m = new CommentModel(res.result);
                return m;
            }
        } catch (err) {
            console.log(ftag, "err: ", err);
        }
    }

    async comment_list(qp: QueryParams): Promise<{
        qp: QueryParams;
        items: CommentModel[];
    }> {
        const ftag = `comment_list(),`;
        try {
            console.log(ftag, 'qpBody=', qp.qpBody);
            const res = await ApiService.inst.reqCommentCmd('comment_list', qp.qpBody);
            // console.log(ftag, 'res=', res);
            console.log(ftag, 'res=', res);
            if (res.error) {
                ApiService.inst.notifyError(res);
                return;
            }
            if (res.result) {
                const ret: any = {
                    items: [],
                };
                for (const item of res.result) {
                    const m = new CommentModel(item);
                    ret.items.push(m);
                }
                ret.qp = new QueryParams(res.queryParams);
                return ret;
            }
        } catch (err) {
            console.log(ftag, "err: ", err);
        }
    }
    //////////
}
//////////