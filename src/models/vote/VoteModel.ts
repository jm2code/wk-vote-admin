import DateUtil from '@/util/DateUtil';
import { BaseModel, IBase } from '../base/BaseModel';
import { FileResource, IFileResource } from '../base/FileResource';
import { UserModel } from '../users/UserModel';
import { AgeGroupKeys, IAgeGroup, IJoinCountLimit } from './IAgeGroup';
import { VoteOption } from './VoteOption';
import _ from 'lodash';
import ProjectConfig from '@/project.config';

export interface IVoteOpt extends IBase {
    photo?: IFileResource;
    contents?: 'text';
    label?: string;
    title?: string;
    text?: string;
    background?: string;
    votedCount?: number;
}

export interface IVote extends IBase {
    title?: string;
    tags?: string[];
    tsVoteEnd?: number;
    tsVoteStart?: number;
    hasStartAt?: 'Y' | 'N';
    hasEndAt?: 'Y' | 'N';
    hasJoinLimit?: 'Y' | 'N';
    closedByUser?: 'Y' | 'N';
    visible?: 'Y' | 'N' | string;
    state?: string;
    tsClosed?: number;
    tsVotedFirst?: number;
    tsVotedLast?: number;
    votedCount?: number;
    displayOrder?: number;
    resultOpen?: 'directAt' | 'endAt' | string;
    contentType?: 'photo' | 'text' | string;
    joinType?: 'public' | 'linkOnly' | string;
    creator?: any;
    data?: any;
    me?: 'L' | 'R';
}

export class VoteModel extends BaseModel {
    static readonly ModelName = 'VoteModel';

    static readonly ContentType = {
        photo: 'photo',
        text: 'text',
    };

    static readonly ContentTypeName = {
        photo: '이미지',
        text: '텍스트',
    };

    static readonly JoinTypeName = {
        public: '전체 공개',
        linkOnly: '링크로만 참여 가능',
    };

    static readonly Label = {
        title: '제목',
        voteStart: '투표 개시',
        voteEnd: '투표 마감',
        contentType: '내용 형식',
        joinType: '투표 참여 방법',
        joinCountLimit: '투표 인원 제한',
        createdTs: '등록일',
        updatedTs: '수정일',
        resultOpen: '투표 결과 공개',
        passwd: '비밀번호',
        visible: '투표 게시',
        votedCount: '투표 참여자',
        commentCount: '댓글수',
        displayOrder: '노출 우선순위',
        joinCount: '투표 참여 상황',
    }

    static readonly Placeholder = {
        title: '투표 제목을 입력해 주세요.',
        content: '투표 내용 작성을 완료해 주세요.',
        tags: '연관 검색어를 입력해 주세요.',
        tsVoteStart: '투표 개시 일시를 입력해 주세요.',
        tsVoteEnd: '투표 마감 일시를 입력해 주세요.',
        voteEnd: '투표 마감',
        contentType: '내용 형식',
        joinType: '투표 참여 방법',
        joinCountLimit: '투표 인원 제한',
        createdTs: '등록일',
        updatedTs: '수정일',
        resultOpen: '투표 결과 공개',
        passwd: '비밀번호',
        visible: '투표 게시',
    };

    //////////
    creator: UserModel;
    opt1: VoteOption = new VoteOption({
        label: '옵션1',
    });
    opt2: VoteOption = new VoteOption({
        label: '옵션2',
    });
    joinCountLimit: IJoinCountLimit;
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
                this.opt1 = new VoteOption(_.clone(attrs.data.voteOptions.opt1));
                this.opt2 = new VoteOption(_.clone(attrs.data.voteOptions.opt2));
                this.opt1.voteIdx = this.objectId;
                this.opt2.voteIdx = this.objectId;
                if (attrs.me) {
                    this.opt1.votedByMe = attrs.me === 'L' ? 'Y' : 'N';
                    this.opt2.votedByMe = attrs.me === 'R' ? 'Y' : 'N';
                }
                if (attrs.data.votedCount) {
                    this.opt1.votedCount = attrs.data.votedCount.opt1 || 0;
                    this.opt2.votedCount = attrs.data.votedCount.opt2 || 0;
                }
            }
            if (attrs.data.joinCountLimit) {
                this.joinCountLimit = attrs.data.joinCountLimit;
            }
        }
        attrs.tags ||= [];
        attrs.hasStartAt ||= 'N';
        attrs.hasEndAt ||= 'N';
        attrs.closedByUser ||= 'N';
        attrs.resultOpen ||= 'directAt';
        attrs.tsVoteStart ||= Date.now();
        attrs.visible ||= 'Y';
        attrs.joinType ||= 'public';
        attrs.hasJoinLimit ||= 'N';

        if (!this.joinCountLimit) {
            this.initJoinCountLimit();
        }
    }

    //////////

    get votedByMe(): boolean {
        return this.opt1.votedByMe === 'Y' || this.opt2.votedByMe === 'Y';
    }

    get isClosedState(): boolean {
        return this.attrs.state === 'closed';
    }

    get share_description(): string {
        const ret = `${this.opt1?.attrs?.title || this.opt1?.attrs?.text} vs ${this.opt2?.attrs?.title || this.opt2?.attrs?.text
            } | 궁금한 선택, 망설이지 말고 투표로 결정!`;
        return ret;
    }

    get share_url(): string {
        return `${ProjectConfig.server_config.clientUrl}/client/votes/${this.objectId}`;
    }

    get share_imageUrls(): string[] {
        const ret = [];
        if (this.attrs.contentType === 'photo') {
            if (this.opt1?.frPhoto?.fileUrl) {
                ret.push(this.opt1.frPhoto.fileUrl);
            }
            if (this.opt2?.frPhoto?.fileUrl) {
                ret.push(this.opt2.frPhoto.fileUrl);
            }
        }
        if (ret.length === 0) {
            ret.push(
                `${ProjectConfig.server_config.clientUrl}/images/logo/voti-logo.png`
            );
        }
        return ret;
    }

    initJoinCountLimit() {
        this.attrs.data ||= {};
        this.attrs.data.joinCountLimit ||= {};

        this.attrs.data.joinCountLimit.gender ||= {
            male: 0,
            female: 0,
            total: 0,
        };
        this.attrs.data.joinCountLimit.age ||= {};
        for (const key of AgeGroupKeys) {
            this.attrs.data.joinCountLimit.age[key] = 0;
        }
        this.attrs.data.joinCountLimit.age.total ||= 0;
    }

    get creatorPhoto(): string {
        if (this.creator?.photo) {
            return this.creator.photo.fileUrl;
        }
        return '/icons/profile.svg';
    }

    updatable(): boolean {
        return this.attrs.data.tsVoteFirst;
    }

    hasContent(): boolean {
        if (!this.attrs.contentType) {
            return false;
        }
        if (
            this.opt1?.hasContent(this.attrs.contentType) &&
            this.opt2?.hasContent(this.attrs.contentType)
        ) {
            return true;
        }
        return false;
    }

    checkValid(key: string): boolean {
        switch (key) {
            case 'contentType':
                return this.hasContent();
            case 'joinCountLimit': {
                if (this.attrs.hasJoinLimit === 'Y') {
                    return this.joinCountTotal > 0;
                }
                return true;
            }
        }
    }

    validErr(key: string): string {
        switch (key) {
            case 'joinCountLimit': {
                if (this.attrs.hasJoinLimit === 'Y') {
                    if (this.joinCountTotal === 0) {
                        return '참여 인원을 지정해 주세요.';
                    }
                    const jc = this.attrs.data.joinCountLimit;
                    if (jc.gender?.total > 0 && jc.age?.total > 0) {
                        if (jc.gender?.total !== jc.age?.total) {
                            return '성별과 연령대의 참여 인원이 일치하지 않습니다.';
                        }
                    }
                }
                return;
            }
        }
    }

    get joinCountTotal(): number {
        const jc = this.attrs.data.joinCountLimit;
        if (!jc) {
            return 0;
        }
        return Math.max(jc.gender?.total || 0, jc.age?.total || 0);
    }

    get viewCount(): number {
        return this.attrs?.data?.viewCount || 0;
    }

    get agoStart(): string {
        if (!this.attrs.tsVoteStart) {
            return '';
        }
        const seconds = (Date.now() - this.attrs.tsVoteStart) / 1000;
        const h = seconds / 3600;
        if (h < 1) {
            return '방금 전';
        }
        const tp = DateUtil.timePeriod(seconds);
        return `${tp} 전`;
    }

    //////////
    getColumnValue(key: string) {
        switch (key) {
            case 'createdTs':
                return DateUtil.format(this.attrs.createdTs, 'YYYY-MM-DD HH:mm');
            case 'updatedTs':
                return DateUtil.format(this.attrs.updatedTs, 'YYYY-MM-DD HH:mm');
            case 'contentType':
                return VoteModel.ContentTypeName[this.attrs.contentType];
            case 'hasStartAt':
            case 'voteStart': {
                if (this.attrs.hasStartAt === 'Y') {
                    return DateUtil.format(this.attrs.tsVoteStart, 'YYYY-MM-DD HH:mm');
                }
                return '바로 개시';
            }
            case 'hasEndAt':
            case 'voteEnd': {
                if (this.attrs.hasEndAt === 'Y') {
                    return DateUtil.format(this.attrs.tsVoteEnd, 'YYYY-MM-DD HH:mm');
                }
                return '미설정';
            }
            case 'closedAt': {
                if (this.attrs.tsClosed) {
                    return DateUtil.format(this.attrs.tsClosed, 'YYYY-MM-DD HH:mm');
                }
                return '';
            }
            case 'voteFirstLastAt': {

                if (this.attrs.tsVotedFirst || this.attrs.tsVotedLast) {
                    let ret;
                    if (this.attrs.tsVotedFirst) {
                        ret = DateUtil.format(this.attrs.tsVotedFirst, 'YYYY-MM-DD HH:mm');
                        ret += ' ~ ';
                    }
                    if (this.attrs.tsVotedLast) {
                        if (!ret) {
                            ret = ' ~ ';
                        }
                        ret += DateUtil.format(this.attrs.tsVotedLast, 'YYYY-MM-DD HH:mm');
                    }
                    return ret;
                }
            }
            case 'joinCountLimit': {
                if (this.attrs.hasJoinLimit === 'Y') {
                    return `${this.joinCountTotal}명`;
                }
                return '미지정';
            }
            case 'joinType': {
                return VoteModel.JoinTypeName[this.attrs.joinType];
            }
            // case 'visible': {
            //     if (this.attrs.visible === 'Y') {
            //         return '투표 보기에 표시';
            //     }
            //     return '투표 보기에 표시 안함';
            // }
            case 'visible': {
                if (this.attrs.visible === 'Y') {
                    return '공개';
                }
                return '비공개';
            }
            case 'tags': {
                return this.attrs.tags.join(', ');
            }
            case 'duration': {
                if (this.attrs.hasStartAt !== 'Y' && this.attrs.hasEndAt !== 'Y') {
                    return '투표 기간 미지정';
                }
                let ret = '';
                if (this.attrs.hasStartAt === 'Y') {
                    ret += DateUtil.format(this.attrs.tsVoteStart, 'YYYY-MM-DD HH:mm');
                    ret += ' ~ ';
                }
                if (this.attrs.hasEndAt === 'Y') {
                    if (ret.length === 0) {
                        ret += ' ~ ';
                    }
                    ret += DateUtil.format(this.attrs.tsVoteEnd, 'YYYY-MM-DD HH:mm');
                }
                return ret;
            }
            case 'votedCount': {
                const l = this.attrs.data?.votedCount?.opt1 || 0;
                const r = this.attrs.data?.votedCount?.opt2 || 0;
                const total = l + r;
                if (total === 0) {
                    return '';
                }
                return `${total}(${l}/${r})`;
            }
            case 'commentCount': {
                return this.attrs.data?.commentCount || 0;
            }
            case 'displayOrder': {
                return this.attrs.displayOrder > 0 ? this.attrs.displayOrder : '';
            }
        }
        return this.attrs[key];
    }

    //////////
} // end of class
