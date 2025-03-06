import ProjectConfig from "@/project.config";
import EventService from "./event.service";

//////////
export default class ApiService {

    static readonly TAG = `ApiService`;

    // cbUrl?: string;

    //////////
    private static _instance: ApiService;
    public static get inst() {
        return this._instance || (this._instance = new ApiService());
    }
    //////////

    // me: UserModel;

    set access_token(access_token: string) {
        const key = `${ProjectConfig.inst.deriveQualifiedKey}-access_token`;
        if (typeof window !== "undefined") {
            localStorage.setItem(key, access_token);
        }
    }

    get access_token(): string {
        const key = `${ProjectConfig.inst.deriveQualifiedKey}-access_token`;
        if (typeof window !== "undefined") {
            return localStorage.getItem(key);
        }
    }

    set backUrl(value: string) {
        const key = `${ProjectConfig.inst.deriveQualifiedKey}-backUrl`;
        if (typeof window !== "undefined") {
            localStorage.setItem(key, value);
        }
    }

    get backUrl(): string {
        const key = `${ProjectConfig.inst.deriveQualifiedKey}-backUrl`;
        if (typeof window !== "undefined") {
            return localStorage.getItem(key);
        }
    }

    get apiUrl() {
        // let url = `${ProjectConfig.server_config.apiNext}`;
        // if (process?.env?.run_mode) {
        //     url = `${ProjectConfig.server_config.apiUrl}`;
        // }
        return ProjectConfig.server_config.apiUrl;
    }

    get headers() {
        const headers = {
            'Accept': 'application/json',
            'Content-Type': 'application/json',
            'X-Crazy-Master-Key': ProjectConfig.server_config.masterKey,
            'X-Crazy-Client-Key': ProjectConfig.server_config.clientKey,
            'X-Crazy-REST-API-Key': ProjectConfig.server_config.apiKey,
        };
        if (this.access_token) {
            headers['Authorization'] = `Bearer ${this.access_token}`;
        }
        return headers;
    }

    async reqCmd(path = 'auth/cmd', body: any = {}) {
        const ftag = `${ApiService.TAG}:reqCmd(${path}),`;
        // console.log(ftag, 'req=', req, req.body);
        try {

            // if (localStorage) {
            //     const item1 = localStorage.getItem("item1");
            // }

            // console.log(ftag, 'env=', process?.env);
            // console.log(ftag, 'run_mode=', process?.env?.run_mode);
            // console.log(ftag, 'body=', body);
            // console.log(ftag, 'cookie=', document.cookie);
            // console.log(ftag, 'access_token=', this.access_token);
            // console.log(ftag, 'cfg=', ProjectConfig.inst.loadEnv());
            // const url = `${ProjectConfig.server_config.apiUrl}/${path}`;
            const url = `${this.apiUrl}/${path}`;
            // if (process?.env) {
            //     url = `${ProjectConfig.server_config.apiUrl}/${path}`;
            // }
            // const url = `/api/${path}}`;
            // console.log(ftag, 'url=', url);
            // console.log(ftag, 'headers=', this.headers);
            // // const res = await fetch(url, req);
            const res = await fetch(url, {
                method: 'post',
                headers: this.headers,
                body: JSON.stringify(body),
            });
            // console.log(ftag, 'res=', res);
            let ret: any = {};
            switch (res.status) {
                case 200: {
                    ret = await res.json();
                    break;
                }
                case 500: {
                    EventService.publish(
                        EventService.Evt.error,
                        new Error(`서버와 통신이 원활하지 않습니다. \n${res.statusText}(${res.status})`));
                }
                case 403:
                case 404: {
                    EventService.publish(
                        EventService.Evt.error,
                        new Error(`wrong command : ${url} \n${res.statusText}(${res.status})`));
                }
            }
            ret.status = res.status;
            ret.statusText = res.statusText;
            // console.log(ftag, 'ret=', ret);
            return ret;
        } catch (err: any) {
            console.log(ftag, 'err=', err);
            // console.error(ftag, 'errno=', err.errno);
            EventService.publish(
                EventService.Evt.error,
                new Error('서버와 통신이 원활하지 않습니다.'));
            throw err;
        }
    }

    //////////

    //////////

    notifyError(res: any) {
        EventService.publish(
            EventService.Evt.error,
            new Error(res.error.message));
    }


    async reqAuthCmd(command: string, body: any = {}): Promise<any> {
        body.command = command;
        return await this.reqCmd('auth/cmd', body);
    }
    async reqUserCmd(command: string, body: any = {}): Promise<any> {
        body.command = command;
        return await this.reqCmd('user/cmd', body);
    }
    async reqPostCmd(command: string, body: any = {}): Promise<any> {
        body.command = command;
        return await this.reqCmd('post/cmd', body);
    }
    async reqPopupCmd(command: string, body: any = {}): Promise<any> {
        body.command = command;
        return await this.reqCmd('popup/cmd', body);
    }
    async reqPayCmd(command: string, body: any = {}): Promise<any> {
        body.command = command;
        return await this.reqCmd('pay/cmd', body);
    }
    async reqAdmCmd(command: string, body: any = {}): Promise<any> {
        body.command = command;
        return await this.reqCmd('adm/cmd', body);
    }
    async reqSummaryCmd(command: string, body: any = {}): Promise<any> {
        body.command = command;
        return await this.reqCmd('summary/cmd', body);
    }
    async reqNotifyCmd(command: string, body: any = {}): Promise<any> {
        body.command = command;
        return await this.reqCmd('notify/cmd', body);
    }
    async reqCulogCmd(command: string, body: any = {}): Promise<any> {
        body.command = command;
        return await this.reqCmd('culog/cmd', body);
    }
    async reqSysCmd(command: string, body: any = {}): Promise<any> {
        body.command = command;
        return await this.reqCmd('sys/cmd', body);
    }
    async reqDeviceCmd(command: string, body: any = {}): Promise<any> {
        body.command = command;
        return await this.reqCmd('device/cmd', body);
    }
    async reqJag(serviceId: string, command: string, data: any = {}): Promise<any> {
        return await ApiService.inst.reqSysCmd('sys_jag', {
            jagUrl: 'wss://www.quickclean.kr/ws',
            serviceId: serviceId,
            jagCommand: command,
            data: data,
        });
    }
    //////////
    async reqCommentCmd(command: string, body: any = {}): Promise<any> {
        body.command = command;
        return await this.reqCmd('comment/cmd', body);
    }
    async reqAccuseCmd(command: string, body: any = {}): Promise<any> {
        body.command = command;
        return await this.reqCmd('accuse/cmd', body);
    }
    async reqCdCmd(command: string, body: any = {}): Promise<any> {
        body.command = command;
        return await this.reqCmd('cd/cmd', body);
    }
    async reqDatCmd(command: string, body: any = {}): Promise<any> {
        body.command = command;
        return await this.reqCmd('dat/cmd', body);
    }
    async reqFolderCmd(command: string, body: any = {}): Promise<any> {
        body.command = command;
        return await this.reqCmd('folder/cmd', body);
    }
    async reqTagCmd(command: string, body: any = {}): Promise<any> {
        body.command = command;
        return await this.reqCmd('tag/cmd', body);
    }
    async reqVoteCmd(command: string, body: any = {}): Promise<any> {
        body.command = command;
        return await this.reqCmd('vote/cmd', body);
    }
    //////////


}
//////////
