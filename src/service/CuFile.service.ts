import ProjectConfig from "@/project.config";
import ApiService from "./api.service";
import { FileResource } from "@/models/base/FileResource";


//////////
export class CuFileService {

    //////////
    private static _instance: CuFileService;
    public static get inst() {
        return this._instance || (this._instance = new CuFileService());
    }
    //////////

    get headers() {
        const headers = {
            'X-Crazy-Master-Key': ProjectConfig.server_config.masterKey,
            'X-Crazy-Client-Key': ProjectConfig.server_config.clientKey,
            'X-Crazy-REST-API-Key': ProjectConfig.server_config.apiKey,
        };
        if (ApiService.inst.access_token) {
            headers['Authorization'] = `Bearer ${ApiService.inst.access_token}`;
        }
        return headers;
    }

    async uploadFile(path, file, name: string = null) {
        const ftag = `uploadFile(${path}),`;
        try {
            const formData: FormData = new FormData();
            formData.append('file', file, file.name);

            // console.log(ftag, 'file=', file);

            // const url = ApiService.inst.apiUrl + '/' + path;
            const url = ProjectConfig.server_config.apiUrl + '/' + path;
            // console.log(ftag, 'url=', url);
            const response = await fetch(url, {
                method: "POST",
                headers: this.headers,
                body: formData,
            });
            // console.log(ftag, 'response=', response);
            const result = await response.json();
            console.log(result);
            return result;
        } catch (err) {
            console.log(ftag, 'err=', err);
            throw err;
        }
    }

    // uploadBlob(path: string, blob: Blob) {
    //     const ftag = `uploadBlob(${path}),`;

    //     return new Promise((resolve, reject) => {
    //         return Promise.resolve()
    //             .then(() => {
    //                 // console.log(ftag, 'blob=', blob);
    //                 const formData: FormData = new FormData();
    //                 formData.append('data', blob);
    //                 const url = this.config.serverUrl + '/' + path;
    //                 const httpOptions = { headers: this.config.headers };
    //                 return this.http.post(url, formData, httpOptions);
    //             })
    //             .then((obs: any) => {
    //                 // console.log('uploadBlob(), obs=', obs);
    //                 obs.subscribe((res) => {
    //                     // console.log('uploadBlob(), res=', res);
    //                     resolve(res);
    //                 }, (err) => {
    //                     console.log('uploadBlob(), err=', err);
    //                     reject(err);
    //                 });
    //             })
    //             .catch((err) => {
    //                 console.log('uploadBlob(), err=', err);
    //             });
    //     });
    // }


    // public reqGetFile(path: string, mediaType: string = null) {
    //     return new Promise((resolve, reject) => {
    //         return Promise.resolve()
    //             .then((server) => {
    //                 const url = this.config.serverUrl + '/' + path;
    //                 // console.log('reqGetFile(), url=', url);
    //                 const httpOptions = {
    //                     headers: new HttpHeaders({
    //                         'X-Crazy-Master-Key': ProjectConfig.server_config.masterKey,
    //                         'X-Crazy-Client-Key': ProjectConfig.server_config.clientKey,
    //                         'X-Crazy-REST-API-Key': ProjectConfig.server_config.apiKey,
    //                     })
    //                 };
    //                 return this.http.get(url, {
    //                     responseType: 'blob',
    //                     headers: httpOptions.headers,
    //                 });
    //             })
    //             .then((res) => {
    //                 return res.subscribe((data: any) => {
    //                     // console.log('reqGetFile(), data=', data);
    //                     resolve(data);
    //                 }, (err) => {
    //                     reject(err);
    //                 });
    //             })
    //             .catch((err) => {
    //                 console.log('reqGetFile(), err=', err);
    //                 reject(err);
    //             });
    //     });
    // }

    downloadFile(data: any, mediaType: string, ext: string, filename: string) {
        // const mediaType = 'text/csv';
        const a: any = document.createElement('a');
        a.setAttribute('style', 'display:none;');
        document.body.appendChild(a);
        const blob = new Blob([data], { type: mediaType });
        const url = window.URL.createObjectURL(blob);
        a.href = url;

        a.download = filename + '.' + ext;
        a.click();
    }


    // getFileUrl(path: string): string {
    //     return `${this.config.serverUrl}/files/get.file?path=${path}`;
    // }
    //////////

    async uploadResource(fr: FileResource) {
        const ftag = `uploadResource(${fr.attrs.fileName}),`;
        try {
            return await this.reqUploadResource(
                fr.fileLocal,
                fr.attrs.fileClass,
                fr.attrs.resourceIdx);
        } catch (err) {
            console.log(ftag, 'err=', err);
            throw err;
        }
    }

    async reqUploadResource(file: File, fileClass: string, resourceIdx: string) {
        const ftag = `reqUploadResource(${file.name}, ${fileClass}, ${resourceIdx}),`;
        try {
            const res: any = await this.uploadFile(`media/file?fileClass=${fileClass}&resourceIdx=${resourceIdx}&fileName=${file.name}&fileSize=${file.size}`, file);
            // console.log(ftag, 'res=', res);
            return res;
        } catch (err) {
            console.log(ftag, 'err=', err);
            throw err;
        }
    }

    //////////
    // https://crazyup.monday.com/boards/2871432797/pulses/3447277996
    // async uploadEmrAudio(model: ReservationModel, blob: Blob) {
    //     const ftag = `uploadEmrAudio(${model.objectId}),`;
    //     try {
    //         const fileName = `emr-audio-${DateUtil.format(new Date(), 'YYYYMMDD-HHmmss')}.webm`;
    //         const path = `media/file?fileClass=${Cd.FileClass.emr_audio}&resourceIdx=${model.objectId}&fileName=${fileName}`;
    //         return await this.uploadBlob(path, blob);
    //     } catch (err) {
    //         console.log(ftag, 'err=', err);
    //         throw err;
    //     }
    // }

    // // https://crazyup.monday.com/boards/2871432797/pulses/3700264370
    // async uploadCaptureImage(model: CallModel, blob: Blob): Promise<FileResource> {
    //     const ftag = `uploadCaptureImage(${model.objectId}),`;
    //     try {
    //         const fileName = `capture-${DateUtil.format(new Date(), 'YYYYMMDD-HHmmss')}.jpeg`;
    //         const path = `media/file?fileClass=${CallModel.ModelName}&resourceIdx=${model.objectId}&fileName=${fileName}`;
    //         const res: any = await this.uploadBlob(path, blob);
    //         if (res.result) {
    //             return new FileResource(res.result);
    //         }
    //     } catch (err) {
    //         console.log(ftag, 'err=', err);
    //         throw err;
    //     }
    // }
    //////////

} // end of class
//////////
