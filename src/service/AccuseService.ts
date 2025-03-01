import ApiService from "./api.service";
import QueryParams from "@/models/params/QueryParams";
import { AccuseModel } from "@/models/accuse/AccuseModel";

//////////
export default class AccuseService {
    //////////
    private static _instance: AccuseService;
    public static get inst() {
        return this._instance || (this._instance = new AccuseService());
    }
    //////////

        async accuse_status(objectId: string, status: string): Promise<AccuseModel> {
            const ftag = `accuse_status(${objectId}),`;
            try {
                // console.log(ftag, { body });
                // body.objectId = objectId;
                const res = await ApiService.inst.reqAccuseCmd('accuse_status', {
                    objectId,
                    status,
                });
                // console.log(ftag, 'res=', res);
                if (res.error) {
                    ApiService.inst.notifyError(res);
                    return;
                }
                if (res.result) {
                    const m = new AccuseModel(res.result);
                    return m;
                }
            } catch (err) {
                console.log(ftag, { err });
            }
        }

        async accuse_get(objectId: string): Promise<AccuseModel> {
            const ftag = `accuse_get(${objectId}),`;
            try {
                // console.log(ftag, { body });
                // body.objectId = objectId;
                const res = await ApiService.inst.reqAccuseCmd('accuse_get', {
                    objectId,
                });
                // console.log(ftag, 'res=', res);
                if (res.error) {
                    ApiService.inst.notifyError(res);
                    return;
                }
                if (res.result) {
                    const m = new AccuseModel(res.result);
                    return m;
                }
            } catch (err) {
                console.log(ftag, { err });
            }
        }
    
    
        async accuse_list(qp: QueryParams): Promise<{
            qp: QueryParams;
            items: AccuseModel[];
        }> {
            const ftag = `accuse_list(),`;
            try {
                console.log(ftag, 'qpBody=', qp.qpBody);
                const res = await ApiService.inst.reqAccuseCmd('accuse_list', qp.qpBody);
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
                        const m = new AccuseModel(item);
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


    async accuse_create(model: AccuseModel): Promise<AccuseModel> {
        const ftag = `accuse_create(),`;
        try {
            const res = await ApiService.inst.reqAccuseCmd('accuse_create', model.attrs);
            console.log(ftag, 'res=', res);
            if (res.error) {
                ApiService.inst.notifyError(res);
                return;
            }
            if (res.result) {
                const m = new AccuseModel(res.result);
                return m;
            }
        } catch (err) {
            console.log(ftag, "err: ", err);
        }
    }


}
//////////