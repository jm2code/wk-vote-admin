import DateUtil from "@/util/DateUtil";
import { BaseModel, IBase } from "../base/BaseModel";

export interface IUser extends IBase {
    userId?: string;  // email
    passwd?: string;
    name?: string;
    userClass?: string;
    userLevel?: string;
    phoneNumber?: string;
    company?: string;
    state?: 'active' | 'pending' | 'reject';
    siteIdxList?: string[];
    sites?: any[];
}

export class UserModel extends BaseModel {

    static readonly ModelName = 'UserModel';

    static readonly UserClass = {
        client: 'client',
        admin: 'admin',
        system: 'system',
    };

    static readonly UserLevel = {
        system: 'system',
        admin: 'admin',
        client: 'client',
    }

    static readonly ClientType = {
        admin: 'admin', // 
        client: 'client', //
        app: 'app',
        web: 'web',
    };

    static readonly UserLevelName = {
        system: '시스템 관리자',
        admin: '관리자',
        manager: '매니저',
        client: '사용자',
    }

    static readonly Label = {
        authType: '가입유형',
        gender: '성별',
        birthYear: '출생년도',
        name: '이름',
        userId: '이메일',
        state: '상태',
        createdTs: '등록일',
        updatedTs: '수정일',
        company: '회사명',
        passwd: '비밀번호',
    }

    static readonly Placeholder = {
        name: `${UserModel.Label.name}을 입력해 주세요`,
        phoneNumber: '전화번호를 입력해 주세요',
        company: `${UserModel.Label.company}을 입력하세요`,
        userId: `${UserModel.Label.userId}을 입력하세요`,
        passwd: `${UserModel.Label.passwd}를 입력하세요`,
        passwdConfirm: `${UserModel.Label.passwd}를 한번더 입력하세요`,
    }

    static readonly State = {
        active: 'active',
        dormant: 'dormant',
        withdrawn: 'withdrawn',
        pending: 'pending',
        reject: 'reject',
    };

    static readonly StateName = {
        active: '승인됨',
        pending: '승인대기',
        reject: '거절됨',
    };

    //////////
    //////////
    constructor(
        public attrs: Partial<IUser> = {},
    ) {
        super(attrs);
    }
    //////////

    get isAdmin() {
        return this.attrs.userLevel === UserModel.UserLevel.admin || this.attrs.userLevel === UserModel.UserLevel.system;
    }

    get userLevel() {
        return this.attrs?.userLevel;
    }
    //////////
    getColumnValue(key: string) {
        switch (key) {
            case 'createdTs':
                return DateUtil.format(this.attrs.createdTs, 'YYYY-MM-DD HH:mm');
            case 'updatedTs':
                return DateUtil.format(this.attrs.updatedTs, 'YYYY-MM-DD HH:mm');
            case 'state':
                switch (this.attrs.state) {
                    case 'active':
                        return '승인됨';
                    case 'pending':
                        return '승인 대기';
                    case 'reject':
                        return '거절됨';
                }
            case 'phoneNumber':
                if (this.attrs.phoneNumber) {
                    const phone = this.attrs.phoneNumber;
                    return `${phone.slice(0, 3)}-${phone.slice(3, 7)}-${phone.slice(7)}`;
                }
                return '';
            case 'displayName':
                if (this.userLevel === UserModel.UserLevel.admin || this.userLevel === UserModel.UserLevel.system) {
                    return `(주)아키브`;
                }
                return this.attrs.name || this.attrs.userId;
        }
        return this.attrs[key];
    }

    //////////
} // end of class
