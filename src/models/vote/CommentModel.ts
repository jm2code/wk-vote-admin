import DateUtil from "@/util/DateUtil";
import { BaseModel, IBase } from "../base/BaseModel";
import { UserModel } from "../users/UserModel";


export interface IComment extends IBase {
    modelName?: string;
    modelIdx?: string;
    userIdx?: string;
    likeCount?: number;
    creatorIdx?: string;
    like?: 'Y' | 'N';
    data?: any;
    creator?: any;
}

export class CommentModel extends BaseModel {
    //////////
    static readonly ModelName = 'CommentModel';
    //////////

    //////////
    creator: UserModel;
    //////////
    constructor(
        public attrs: Partial<IComment> = {},
    ) {
        super(attrs);
        if (attrs.creator) {
            this.creator = new UserModel(attrs.creator);
        }
    }
    //////////

    getColumnValue(key: string) {
        const ftag = `getColumnValue(${key}),`;
        switch (key) {
            case 'ago': {
                const tp = DateUtil.timePeriod((Date.now() - this.attrs.createdTs) / 1000);
                return `${tp}`;

            }
            default:
                return super.getColumnValue(key);
        }
    }
    //////////

} // end of class
//////////