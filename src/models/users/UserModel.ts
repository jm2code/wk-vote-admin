import DateUtil from "@/util/DateUtil";
import { BaseModel, IBase } from "../base/BaseModel";
import { FileResource } from "../base/FileResource";

export interface IUser extends IBase {
    userId?: string;  // email
    nickname?: string;
    passwd?: string;
    name?: string;
    email?: string;
    userClass?: string;
    userLevel?: string;
    phoneNumber?: string;
    state?: string;
    authType?: string;
    gender?: 'M' | 'F' | string;  // 성별 정보 추가
    birthYear?: number;  // 생년 정보 추가
    isTester?: boolean;
    data?: any;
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
        nickname: '닉네임',
        phoneNumber: '전화번호',
        voteCreateCount: '투표등록',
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
    photo: FileResource;
    //////////
    constructor(
        public attrs: Partial<IUser> = {},
    ) {
        super(attrs);
        if (attrs.data) {
            // console.log('UserModel', 'data=', attrs.data);
            if (attrs.data.photo) {
                this.photo = new FileResource(attrs.data.photo);
                // console.log('UserModel', 'photo=', this.photo);
            }
        }
    }
    //////////

    get avatar() {
        return this.photo?.fileUrl || '/icons/profile.svg';
    }

    get isAdmin() {
        return this.attrs.userLevel === UserModel.UserLevel.admin || this.attrs.userLevel === UserModel.UserLevel.system;
    }

    get userLevel() {
        return this.attrs?.userLevel;
    }

    get participation(): string[] {
        if (this.attrs?.data?.voted) {
            return Object.keys(this.attrs.data.voted);
        }
        return [];
    }

    get voteCreate() {
        const ret = this.attrs?.data?.voteCreate || {
            count: 0,
            visible: [],
            invisible: [],
        };
        return ret;
    }
    //////////
    getColumnValue(key: string) {
        switch (key) {
            case 'createdTs':
                return DateUtil.format(this.attrs.createdTs, 'YYYY-MM-DD HH:mm');
            case 'updatedTs':
                return DateUtil.format(this.attrs.updatedTs, 'YYYY-MM-DD HH:mm');
            case 'voteCreateCount':
                return this.voteCreate.count;
            // case 'state':
            //     switch (this.attrs.state) {
            //         case 'active':
            //             return '승인됨';
            //         case 'pending':
            //             return '승인 대기';
            //         case 'reject':
            //             return '거절됨';
            //     }
            case 'phoneNumber':
                if (this.attrs.phoneNumber) {
                    const phone = this.attrs.phoneNumber;
                    return `${phone.slice(0, 3)}-${phone.slice(3, 7)}-${phone.slice(7)}`;
                }
                return '';
            case 'displayName':
                if (this.userLevel === UserModel.UserLevel.admin || this.userLevel === UserModel.UserLevel.system) {
                    return `관리자`;
                }
                return this.attrs.name || this.attrs.userId;
        }
        return this.attrs[key];
    }

    static simpleHash(str) {
        let hash = 0;
        for (let i = 0; i < str.length; i++) {
            const char = str.charCodeAt(i);
            hash = (hash << 5) - hash + char;
        }
        // Convert to 32bit unsigned integer in base 36 and pad with "0" to ensure length is 7.
        return (hash >>> 0).toString(36).padStart(6, '0');
    };
    //////////
} // end of class
