import ApiService from "./api.service";
import QueryParams from "@/models/params/QueryParams";


//////////
export default class TagService {
    //////////
    private static _instance: TagService;
    public static get inst() {
        return this._instance || (this._instance = new TagService());
    }
    //////////


    async tags_update(tags: string[]): Promise<string[]> {
        const ftag = `tags_update(),`;
        try {
            const res = await ApiService.inst.reqTagCmd('tags_update', {
                tags: tags,
            });
            // console.log(ftag, 'res=', res);
            if (res.error) {
                ApiService.inst.notifyError(res);
                return;
            }
            if (res.result) {
                return res.result;
            }
        } catch (err) {
            console.log(ftag, "err: ", err);
        }
    }

    async tags_list(): Promise<string[]> {
        const ftag = `tags_list(),`;
        try {
            const res = await ApiService.inst.reqTagCmd('tags_list');
            // console.log(ftag, 'res=', res);
            if (res.error) {
                ApiService.inst.notifyError(res);
                return;
            }
            if (res.result) {
                return res.result;
            }
        } catch (err) {
            console.log(ftag, "err: ", err);
        }
    }
    //////////
}
//////////