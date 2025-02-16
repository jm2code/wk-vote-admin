import { VoteModel } from "@/models/vote/VoteModel";
import { VoteContent } from "./VoteContent";
import { VoteJoinCount } from "./VoteJoinCount";
import { VoteJoinType } from "./VoteJoinType";
import { VoteSettings } from "./VoteSettings";
import { VoteTags } from "./VoteTags";
import { VoteTitle } from "./VoteTitle";


export class VoteAddSteps {
    static readonly steps = [
        {
            label: '투표 제목',
            description: `투표 제목을 30자 이내로 입력해 주세요`,
            content: VoteTitle,
        },
        {
            label: '투표 내용',
            description:
                '표시될 투표 내용을 사진 또는 텍스트 중 선택해 주세요',
            content: VoteContent,
        },
        {
            label: '연관 검색어',
            description: `투표와 관련된 연관 검색어를 최소 3개 이상 입력해 주세요`,
            content: VoteTags,
        },
        {
            label: '투표 설정',
            description: `투표 시작 및 종료 관련 설정을 해주세요`,
            content: VoteSettings,
        },
        {
            label: VoteModel.Label.joinType,
            description: `투표 참여 방법`,
            content: VoteJoinType,
        },
        {
            label: VoteModel.Label.joinCountLimit,
            description: `각 연령대별 성별 참여 인원을 지정할 수 있습니다.`,
            content: VoteJoinCount,
        },
    ];
}