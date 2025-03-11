import ProjectConfig from "@/project.config";
import ApiService from "./api.service";
import { IUser, UserModel } from "@/models/users/UserModel";


export default class AuthService {
    //////////
    private static _instance: AuthService;
    public static get inst() {
        return this._instance || (this._instance = new AuthService());
    }
    //////////

    me: UserModel;

    // isLoading = false;

    async phone_certify_code_send(phoneNumber: string) {
        const ftag = `phone_certify_code_send(${phoneNumber}),`;
        try {
            const res = await ApiService.inst.reqUserCmd('phone_certify_code_send', {
                phoneNumber: phoneNumber,
            });
            console.log(ftag, 'res=', res);
            if (res.error) {
                ApiService.inst.notifyError(res);
                return;
            }
            return res.result;
        } catch (err) {
            console.log(ftag, "err: ", err);
        }
    }

    async phone_certify_code_verify(upIdx: string, verifyCode: string) {
        const ftag = `phone_certify_code_verify(${upIdx}),`;
        try {
            const res = await ApiService.inst.reqUserCmd('phone_certify_code_verify', {
                upIdx: upIdx,
                verifyCode: verifyCode,
            });
            // console.log(ftag, 'res=', res);
            if (res.error) {
                ApiService.inst.notifyError(res);
                return;
            }
            return res.result;
        } catch (err) {
            console.log(ftag, "err: ", err);
        }
    }

    async sign_in(userId: string, passwd: string) {
        const ftag = `sign_in(${userId}),`;
        try {
            const res = await ApiService.inst.reqAuthCmd('sign_in', {
                userId: userId,
                passwd: passwd,
            });
            // console.log(ftag, 'res=', res);
            if (res.error) {
                ApiService.inst.notifyError(res);
                return;
            }
            if (res.result) {
                ApiService.inst.access_token = res.result.access_token;
                await this.req_me();
                return res.result;
            }
        } catch (err) {
            console.log(ftag, "err: ", err);
        }
    }

    async sign_up(attr: IUser) {
        const ftag = `sign_up(),`;
        try {
            attr.userLevel = UserModel.UserLevel.client;
            const res = await ApiService.inst.reqAuthCmd('client_signup', attr);
            // console.log(ftag, 'res=', res);
            if (res.error) {
                ApiService.inst.notifyError(res);
                return;
            }
            if (res.result) {
                ApiService.inst.access_token = res.result.access_token;
                await this.req_me();
                return res.result;
            }
        } catch (err) {
            console.log(ftag, "err: ", err);
        }
    }

    async sign_out() {
        const ftag = `sign_out(),`;
        try {
            // console.log(ftag, '=');
            const key = `${ProjectConfig.inst.deriveQualifiedKey}-access_token`;
            // console.log(ftag, 'key=', key);
            if (typeof window !== "undefined") {
                localStorage.removeItem(key)
            }
            this.me = undefined;
            // this.access_token = res.access_token;
        } catch (err) {
            console.log(ftag, 'err=', err);
            throw err;
        }
    }

    async reqMeIfNeed(): Promise<UserModel> {
        const ftag = `reqMeIfNeed(),`;
        try {
            if (this.me) {
                return this.me;
            }
            return this.req_me();
        } catch (err) {
            console.log(ftag, "err: ", err);
        }
    }

    async req_me(): Promise<UserModel> {
        const ftag = `req_me(),`;
        try {
            if (!ApiService.inst.access_token) {
                console.log(ftag, 'no access_token');
                return;
            }
            const res = await ApiService.inst.reqUserCmd('req_me');
            // console.log(ftag, 'res=', res);
            if (res.error) {
                ApiService.inst.notifyError(res);
                return;
            }
            if (res.result) {
                this.me = new UserModel(res.result);
            }
            return this.me;
        } catch (err) {
            console.log(ftag, "err: ", err);
        }
    }

    async check_auth_exist(
        userId: string,
        authType: string,
    ): Promise<number> {
        const ftag = `check_auth_exist(),`;
        try {
            const res = await ApiService.inst.reqUserCmd('check_auth_exist', {
                userId: userId,
                authType: authType,
            });
            // console.log(ftag, 'res=', res);
            if (res.error) {
                ApiService.inst.notifyError(res);
                return;
            }
            if (res.result) {
                return res.result.count;
            }
            return 0;
        } catch (err) {
            console.log(ftag, "err: ", err);
        }
    }
}
