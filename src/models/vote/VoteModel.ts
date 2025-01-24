import DateUtil from "@/util/DateUtil";
import { BaseModel, IBase } from "../base/BaseModel";
import { IFileResource } from "../base/FileResource";


export interface IVoteOpt extends IBase {
    photo?: IFileResource;
    contents?: 'text';
}


export interface IVote extends IBase {
    title?: string;
    contentType?: 'photo' | 'text';
}

export class VoteModel extends BaseModel {

    static readonly ModelName = 'VoteModel';

    static readonly ContentType = {
        photo: 'photo',
        text: 'text',
    };

    static readonly ContentTypeName = {
        photo: '사진',
        text: '글자',
    };

    //////////
    //////////
    constructor(
        public attrs: Partial<IVote> = {},
    ) {
        super(attrs);
    }
    //////////

    //////////
    getColumnValue(key: string) {
        switch (key) {
            case 'createdTs':
                return DateUtil.format(this.attrs.createdTs, 'YYYY-MM-DD HH:mm');
            case 'updatedTs':
                return DateUtil.format(this.attrs.updatedTs, 'YYYY-MM-DD HH:mm');
            case 'contentType':
                return VoteModel.ContentTypeName[this.attrs.contentType];
        }
        return this.attrs[key];
    }

    //////////
} // end of class
