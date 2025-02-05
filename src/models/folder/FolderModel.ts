import { BaseModel, IBase } from "../base/BaseModel";
import { DocFile } from "../base/DocFile";

export interface IFolder extends IBase {
    name?: string;
    folders?: any[];
    folderList?: any[];
    files?: any[];
    fileList?: any[];
}

export class FolderModel extends BaseModel {

    static readonly ModelName = 'FolderModel';

    static readonly Label = {
        name: '이름',
    }

    folderList: FolderModel[] = [];
    fileList: DocFile[] = [];

    //////////
    constructor(
        public attrs: Partial<IFolder> = {},
    ) {
        super(attrs);
        if (attrs.folderList) {
            for (const folder of attrs.folderList) {
                this.folderList.push(new FolderModel(folder));
            }
        }
        if (attrs.fileList) {
            for (const folder of attrs.fileList) {
                this.fileList.push(new DocFile(folder));
            }
        }
    }
    //////////

    hasFolder() {
        if (this.attrs.folders && this.attrs.folders.length > 0) {
            return true;
        }
        return false;
    }

    hasFiles() {
        if (this.attrs.files && this.attrs.files.length > 0) {
            return true;
        }
        return false;
    }

    //////////
    getColumnValue(key: string) {
        // switch (key) {
        //     case 'siteName':
        //         return this.site?.getColumnValue('name');
        // }
        return this.attrs[key];
    }
    //////////
} // end of class
