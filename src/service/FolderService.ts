import { FolderModel } from "@/models/folder/FolderModel";
import ApiService from "./api.service";
import QueryParams from "@/models/params/QueryParams";


//////////
export default class FolderService {
    //////////
    private static _instance: FolderService;
    public static get inst() {
        return this._instance || (this._instance = new FolderService());
    }
    //////////


    async folder_get(objectId: string): Promise<FolderModel> {
        const ftag = `folder_get(${objectId}),`;
        try {
            const res = await ApiService.inst.reqFolderCmd('folder_get', {
                objectId: objectId,
            });
            // console.log(ftag, 'res=', res);
            if (res.error) {
                ApiService.inst.notifyError(res);
                return;
            }
            if (res.result) {
                const m = new FolderModel(res.result);
                return m;
            }
        } catch (err) {
            console.log(ftag, "err: ", err);
        }
    }

    async folder_add_file(folderIdx: string, file: any): Promise<FolderModel> {
        const ftag = `folder_add_file(${folderIdx}),`;
        try {
            const res = await ApiService.inst.reqFolderCmd('folder_add_file', {
                objectId: folderIdx,
                file: file,
            });
            // console.log(ftag, 'res=', res);
            if (res.error) {
                ApiService.inst.notifyError(res);
                return;
            }
            if (res.result) {
                const m = new FolderModel(res.result);
                return m;
            }
        } catch (err) {
            console.log(ftag, "err: ", err);
        }
    }

    async folder_remove_files(folderIdx: string, fileIdList: string[]): Promise<FolderModel> {
        const ftag = `folder_remove_files(${folderIdx}),`;
        try {
            const res = await ApiService.inst.reqFolderCmd('folder_remove_files', {
                objectId: folderIdx,
                fileIdList: fileIdList,
            });
            // console.log(ftag, 'res=', res);
            if (res.error) {
                ApiService.inst.notifyError(res);
                return;
            }
            if (res.result) {
                const m = new FolderModel(res.result);
                return m;
            }
        } catch (err) {
            console.log(ftag, "err: ", err);
        }
    }
    //////////
}
//////////