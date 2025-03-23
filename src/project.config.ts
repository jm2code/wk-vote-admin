

export default class ProjectConfig {

    static readonly project = 'vote';
    static readonly clientType = 'admin';
    static readonly stage = 'prod';
    static readonly version = `${ProjectConfig.stage}-001-1126-1136`;

    static readonly server_config = {
        serverUrl: ProjectConfig.project,
        project: ProjectConfig.project,
        masterKey: 'Ftg7GAh4mp',
        clientKey: `${ProjectConfig.project}-${ProjectConfig.clientType}`,
        apiKey: '44HQGFWh2M',
        apiUrl: process.env.NEXT_PUBLIC_API_HOST || `https://vote-api.crazyupinc.com/vote`,
        clientUrl: 'https://wk-vote-web.vercel.app',
        // apiUrl: `http://localhost:12419/vote`,
        // apiNext: `/api/web`,
        // wsServerUrl: `ws://192.168.1.104:12288`,
    };


    private _data: any;

    //////////
    private static _instance: ProjectConfig;
    public static get inst() {
        return this._instance || (this._instance = new ProjectConfig());
    }
    //////////

    get deriveQualifiedKey(): string {
        return `${ProjectConfig.project}-${ProjectConfig.clientType}-${ProjectConfig.stage}`;
    }

    loadEnv(): any {
        const ftag = `loadEnv(),`;
        // Log.loge(ftag, `cwd=`, process.cwd());
        if (this._data) {
            return this._data;
        }
        try {
            // Log.loge(ftag, `__dirname=`, __dirname);
            // Log.loge(ftag, `pj=`, path.join(__dirname, ProjectConfig.envPath));
            const cwd = process.cwd();
            console.log(ftag, 'cwd=', cwd);
            console.log(ftag, 'run_mode=', process?.env?.run_mode);
            // dotenv.config({
            //     path: path.join(cwd, ProjectConfig.envPath),
            // // });
            // Log.loge(ftag, `run_mode=`, this.run_mode);
            // Log.loge(ftag, `PROJECT=`, process.env.PROJECT);
            return this._data;
        } catch (err) {
            // Log.loge(ftag, 'err=', err);
            throw err;
        }
    }

    get run_mode(): string | undefined {
        const ret = process.env.run_mode || 'local';
        return ret;
    }

    get isLocalMode(): boolean {
        if (this.run_mode === 'local') {
            return true;
        }
        return false;
    }



}
