import ProjectConfig from "@/project.config";
import ApiService from "./api.service";
import { IUser, UserModel } from "@/models/users/UserModel";
import QueryParams from "@/models/params/QueryParams";


export default class UserService {
    //////////
    private static _instance: UserService;
    public static get inst() {
        return this._instance || (this._instance = new UserService());
    }
    //////////


    async user_list(qp: QueryParams): Promise<
        {
            qp: QueryParams;
            items: UserModel[];
        }
    > {
        const ftag = `user_list(),`;
        try {
            qp.attrs.pageSize ||= 1000;
            const res = await ApiService.inst.reqUserCmd('user_list', qp.qpBody);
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
                    const m = new UserModel(item);
                    ret.items.push(m);
                }
                ret.qp = new QueryParams(res.queryParams);
                return ret;
            }
        } catch (err) {
            console.log(ftag, "err: ", err);
        }
    }

    async user_create(attrs: IUser): Promise<UserModel> {
        const ftag = `user_create(${attrs.userId}),`;
        try {
            const res = await ApiService.inst.reqUserCmd('user_create', attrs);
            // console.log(ftag, 'res=', res);
            if (res.error) {
                ApiService.inst.notifyError(res);
                return;
            }
            if (res.result) {
                const m = new UserModel(res.result);
                return m;
            }
        } catch (err) {
            console.log(ftag, "err: ", err);
        }
    }

    async user_update(attrs: IUser): Promise<UserModel> {
        const ftag = `user_update(),`;
        try {
            const res = await ApiService.inst.reqUserCmd('user_update', attrs);
            // console.log(ftag, 'res=', res);
            if (res.error) {
                ApiService.inst.notifyError(res);
                return;
            }
            if (res.result) {
                const m = new UserModel(res.result);
                return m;
            }
        } catch (err) {
            console.log(ftag, "err: ", err);
        }
    }

    async user_get(objectId: string): Promise<UserModel> {
        const ftag = `user_get(${objectId}),`;
        try {
            const res = await ApiService.inst.reqUserCmd('user_get', {
                objectId: objectId,
            });
            // console.log(ftag, 'res=', res);
            if (res.error) {
                ApiService.inst.notifyError(res);
                return;
            }
            if (res.result) {
                const m = new UserModel(res.result);
                return m;
            }
        } catch (err) {
            console.log(ftag, "err: ", err);
        }
    }

    async user_detail(objectId: string): Promise<UserModel> {
        const ftag = `user_detail(${objectId}),`;
        try {
            const res = await ApiService.inst.reqUserCmd('user_detail', {
                objectId: objectId,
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

    async user_delete(objectId: string): Promise<any> {
        const ftag = `user_delete(${objectId}),`;
        try {
            const res = await ApiService.inst.reqUserCmd('user_delete', {
                objectId: objectId,
            });
            // console.log(ftag, 'res=', res);
            if (res.error) {
                ApiService.inst.notifyError(res);
                return;
            }
            if (res.result) {
                // const m = new UserModel(res.result);
                return res.result;
            }
        } catch (err) {
            console.log(ftag, "err: ", err);
        }
    }

    async user_part(levels = []): Promise<UserModel[]> {
        const ftag = `user_part(),`;
        try {
            const res = await ApiService.inst.reqUserCmd('user_part', {
                levels: levels,
            });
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
                    const m = new UserModel(item);
                    ret.items.push(m);
                }
                // ret.qp = new QueryParams(res.queryParams);
                return ret.items;
            }
        } catch (err) {
            console.log(ftag, "err: ", err);
        }
    }

}