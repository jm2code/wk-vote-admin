import DateUtil from "@/util/DateUtil";
import { BaseModel, IBase } from "../base/BaseModel";
import { IFileResource } from "../base/FileResource";
import { UserModel } from "../users/UserModel";


export interface IVoteOpt extends IBase {
    photo?: IFileResource;
    photoLocal?: any;
    contents?: 'text';
    title?: string;
}


export interface IVote extends IBase {
    title?: string;
    tags?: string[];
    tsVoteEnd?: number;
    tsVoteStart?: number;
    visible?: 'Y' | 'N';
    contentType?: 'photo' | 'text' | string;
    creator?: any;
    data?: any;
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
    creator: UserModel;
    opt1: IVoteOpt = {
        title: '옵션1',
    };
    opt2: IVoteOpt = {
        title: '옵션2',
    };
    //////////
    constructor(
        public attrs: Partial<IVote> = {},
    ) {
        super(attrs);
        if (attrs.creator) {
            this.creator = new UserModel(attrs.creator);
        }
        if (attrs.data) {
            if (attrs.data.voteOptions) {
                this.opt1 = attrs.data.voteOptions.opt1;
                this.opt2 = attrs.data.voteOptions.opt2;
            }

        }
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
