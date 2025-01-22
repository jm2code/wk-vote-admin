import ProjectConfig from "@/project.config";
import DateUtil from "@/util/DateUtil";

export interface IFileResource {
    resourceIdx: string;
    fileClass: string;
    fileId: string;
    fileName: string;
    fileSize: number;
    index: number;
}

export class FileResource {

    fileLocal: File;
    fileLocalSrc: any;

    addMode = false
    isHover = false;

    //////////
    constructor(
        public attrs: Partial<IFileResource> = {},
    ) {
    }
    //////////
    set(key: string, value: any) {
        this.attrs[key] = value;
    }
    //////////

    get fileUrl(): string | undefined {
        if (this.attrs?.fileId) {
            if (this.attrs.fileName) {
                let ret = `${ProjectConfig.server_config.apiUrl}/media/file/${this.attrs.fileName}?`;
                ret += `fileClass=${this.attrs.fileClass}&resourceIdx=${this.attrs.resourceIdx}&fileId=${this.attrs.fileId}`;
                return ret;    
            }
            let ret = `${ProjectConfig.server_config.apiUrl}/media/file?`;
            ret += `fileClass=${this.attrs.fileClass}&resourceIdx=${this.attrs.resourceIdx}&fileId=${this.attrs.fileId}`;
            if (this.attrs.fileName) {
                // if (this.attrs.fileName.endsWith('.pptx')) {
                //     ret += `&fileName=${this.attrs.resourceIdx}.pptx`;
                // }
                // if (this.attrs.fileName.endsWith('.ppt')) {
                //     ret += `&fileName=${this.attrs.resourceIdx}.ppt`;
                // }
                ret += `&fileName=${this.attrs.fileName}`;
                return ret;
                // return `${ProjectConfig.server_config.apiUrl}/media/file?fileClass=${this.attrs.fileClass}&resourceIdx=${this.attrs.resourceIdx}&fileId=${this.attrs.fileId}`;
                // return `${ApiService.inst.apiUrl}/media/file?fileClass=${this.fileClass}&resourceIdx=${this.resourceIdx}&fileId=${this.fileId}`;
            }
        }
    }
    //////////
} // end of class
