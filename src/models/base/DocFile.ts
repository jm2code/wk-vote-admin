import ProjectConfig from "@/project.config";
import DateUtil from "@/util/DateUtil";
import { FileResource, IFileResource } from "./FileResource";
import { UserModel } from "../users/UserModel";


export class DocFile extends FileResource {

    creator: UserModel;
    createdTs: number;

    //////////
    constructor(
        public attrs: Partial<IFileResource | any> = {},
    ) {
        super(attrs);
        if (attrs.creator) {
            this.creator = new UserModel(attrs.creator);
        }
        if (attrs.createdTs) {
            this.createdTs = attrs.createdTs;
        }
    }
    //////////

    getColumnValue(key: string) {
        switch (key) {
            case 'createdDate':
                return DateUtil.format(this.attrs.createdTs, 'YYYY-MM-DD');
            case 'creatorName':
                if (this.creator) {
                    return this.creator.getColumnValue('displayName');
                }
                return '(주)아키브';
        }
        return this.attrs[key];
    }

    //////////
} // end of class
