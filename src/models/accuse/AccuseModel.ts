import { BaseModel, IBase } from "../base/BaseModel";
import { UserModel } from "../users/UserModel";
import { CommentModel } from "../vote/CommentModel";

export interface IAccuse extends IBase {
    reporterIdx?: string;
    reportedIdx?: string;
    modelName?: string;
    modelIdx?: string;
    status?: 'wait' | 'done';
    data?: any;
    reporter?: any;
    reported?: any;
    comment?: any;
}

export class AccuseModel extends BaseModel {
    //////////
    static readonly ModelName = 'AccuseModel';
    //////////

    static readonly Label = {
        reporter: '신고자',
        reported: '신고대상자',
        reason: '사유',
        vote: '대상 투표',
        status: '상태',
        createdTs: '등록일',
        updatedTs: '수정일',
    }

    static readonly StatusName = {
        wait: '대기',
        done: '완료',
    }

    //////////
    reporter: UserModel;
    reported: UserModel;
    comment: CommentModel;

    //////////
    constructor(
        public attrs: Partial<IAccuse> = {},
    ) {
        super(attrs);
        if (attrs.reporter) {
            this.reporter = new UserModel(attrs.reporter);
        }
        if (attrs.reported) {
            this.reported = new UserModel(attrs.reported);
        }
        if (attrs.comment) {
            this.comment = new CommentModel(attrs.comment);
        }
    }
    //////////

    getColumnValue(key: string) {
        const ftag = `getColumnValue(${key}),`;

        switch (key) {
            case 'reporter': {
                return this.reporter?.attrs?.nickname;
            }
            case 'reported': {
                // console.log(ftag, 'reported=', this.reported);
                return this.reported?.attrs?.nickname;
            }
            case 'reason': {
                return this.attrs?.data?.reason;
            }
            case 'status': {
                return AccuseModel.StatusName[this.attrs.status];
            }
        }
        return super.getColumnValue(key);
    }


} // end of class
