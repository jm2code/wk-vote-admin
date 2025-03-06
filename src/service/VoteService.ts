import { IVoteOpt, VoteModel } from "@/models/vote/VoteModel";
import ApiService from "./api.service";
import QueryParams from "@/models/params/QueryParams";
import { FileResource } from "@/models/base/FileResource";
import { CuFileService } from "./CuFile.service";
import { VoteOption } from "@/models/vote/VoteOption";
import { VoteCollect } from "@/models/vote/VoteCollect";


//////////
export default class VoteService {
    //////////
    private static _instance: VoteService;
    public static get inst() {
        return this._instance || (this._instance = new VoteService());
    }
    //////////


    async vote_create(model: VoteModel): Promise<VoteModel> {
        const ftag = `vote_create(),`;
        try {

            model.attrs.data ||= {};
            model.attrs.data.voteOptions = {
                opt1: model.opt1.attrs,
                opt2: model.opt2.attrs,
            };
            if (model.attrs.hasJoinLimit) {
                model.attrs.data.joinCountLimit = model.joinCountLimit;
            }

            const res = await ApiService.inst.reqVoteCmd('vote_create', model.attrs);
            // console.log(ftag, 'res=', res);
            if (res.error) {
                ApiService.inst.notifyError(res);
                return;
            }
            if (res.result) {
                const m = new VoteModel(res.result);
                if (model.attrs.contentType === VoteModel.ContentType.photo) {
                    model.opt1.frPhoto.attrs.resourceIdx = m.objectId;
                    model.opt2.frPhoto.attrs.resourceIdx = m.objectId;
                    await VoteService.inst.uploadPhoto(model);
                    const body = {
                        data: {
                            voteOptions: {
                                opt1: model.opt1.attrs,
                                opt2: model.opt2.attrs,
                            }
                        }
                    }
                    console.log(ftag, { body });
                    await this.vote_update(m.objectId, body);
                }
                return m;
            }
        } catch (err) {
            console.log(ftag, "err: ", err);
        }
    }

    async vote_delete(objectId: string): Promise<VoteModel> {
        const ftag = `vote_delete(${objectId}),`;
        try {
            const res = await ApiService.inst.reqVoteCmd('vote_delete', {
                objectId: objectId,
            });
            // console.log(ftag, 'res=', res);
            if (res.error) {
                ApiService.inst.notifyError(res);
                return;
            }
            if (res.result) {
                // const m = new VoteModel(res.result);
                return res.result;
            }
        } catch (err) {
            console.log(ftag, "err: ", err);
        }
    }

    async vote_get(objectId: string, increaseViewCount?: string): Promise<VoteModel> {
        const ftag = `vote_get(${objectId}),`;
        try {
            const res = await ApiService.inst.reqVoteCmd('vote_get', {
                objectId: objectId,
                increaseViewCount: increaseViewCount,
            });
            // console.log(ftag, 'res=', res);
            if (res.error) {
                ApiService.inst.notifyError(res);
                return;
            }
            if (res.result) {
                const m = new VoteModel(res.result);
                return m;
            }
        } catch (err) {
            console.log(ftag, "err: ", err);
        }
    }

    async vote_collect(voteIdx: string): Promise<VoteCollect> {
        const ftag = `vote_collect(${voteIdx}),`;
        try {
            const res = await ApiService.inst.reqVoteCmd('vote_collect', {
                voteIdx: voteIdx,
            });
            // console.log(ftag, 'res=', res);
            if (res.error) {
                ApiService.inst.notifyError(res);
                return;
            }
            if (res.result) {
                return new VoteCollect(res.result);
            }
        } catch (err) {
            console.log(ftag, "err: ", err);
        }
    }

    async vote_update(objectId: string, body: any): Promise<VoteModel> {
        const ftag = `vote_update(${objectId}),`;
        try {
            console.log(ftag, { body });
            body.objectId = objectId;
            const res = await ApiService.inst.reqVoteCmd('vote_update', body);
            // console.log(ftag, 'res=', res);
            if (res.error) {
                ApiService.inst.notifyError(res);
                return;
            }
            if (res.result) {
                const m = new VoteModel(res.result);
                return m;
            }
        } catch (err) {
            console.log(ftag, { err });
        }
    }


    async vote_list(qp: QueryParams): Promise<{
        qp: QueryParams;
        items: VoteModel[];
    }> {
        const ftag = `vote_list(),`;
        try {
            // console.log(ftag, 'qpBody=', qp.qpBody);
            const res = await ApiService.inst.reqVoteCmd('vote_list', qp.qpBody);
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
                    const m = new VoteModel(item);
                    ret.items.push(m);
                }
                ret.qp = new QueryParams(res.queryParams);
                return ret;
            }
        } catch (err) {
            console.log(ftag, "err: ", err);
        }
    }

    async vote_items(qp: QueryParams): Promise<{
        qp: QueryParams;
        items: VoteModel[];
    }> {
        const ftag = `vote_items(),`;
        try {
            // console.log(ftag, 'qpBody=', qp.attrs);
            const res = await ApiService.inst.reqVoteCmd('vote_items', { queryParams: qp.attrs },);
            // console.log(ftag, 'res=', res);
            // console.log(ftag, 'res=', res);
            if (res.error) {
                ApiService.inst.notifyError(res);
                return;
            }
            if (res.result) {
                const ret: any = {
                    items: [],
                };
                for (const item of res.result) {
                    const m = new VoteModel(item);
                    // console.log(ftag, 'objectId=', m.objectId);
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
    async uploadPhotoOpt(voteModel: VoteModel, opt: VoteOption): Promise<VoteModel> {
        const ftag = `uploadPhotoOpt(${voteModel.objectId}),`;
        try {
            if (!opt.frPhoto.fileLocal) {
                console.log(ftag, 'no fileLocal');
                return;
            }
            opt.frPhoto.attrs.resourceIdx ||= voteModel.objectId;
            opt.frPhoto.attrs.fileClass ||= VoteModel.ModelName;
            // fr.fileLocal = voteModel.opt1.photoLocal;
            const res = await CuFileService.inst.uploadResource(opt.frPhoto);
            console.log(ftag, { res });
            if (!res.result) {
                return;
            }
            opt.attrs.photo = res.result;
            voteModel.opt1.frPhoto = new FileResource(res.result);
        } catch (err) {
            console.log(ftag, { err });
        }
    }

    async uploadPhoto(voteModel: VoteModel): Promise<any> {
        const ftag = `uploadPhoto(${voteModel.objectId}),`;
        try {
            if (voteModel.opt1.frPhoto) {
                await this.uploadPhotoOpt(voteModel, voteModel.opt1);
            }
            if (voteModel.opt2.frPhoto) {
                await this.uploadPhotoOpt(voteModel, voteModel.opt2);
            }
        } catch (err) {
            console.log(ftag, { err });
        }
    }
}
//////////
