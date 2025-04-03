# 투표 서비스 관리자 기능 정의서

**문서 버전**: 1.0.0  
**작성일**: 2025-04-03  
**작성자**: 코드연구소 개발팀

## 개요

본 문서는 투표 서비스의 관리자 웹 애플리케이션에 포함된 모든 기능을 포괄적으로 정의합니다.

## 1. 기본 정보

| 항목 | 내용 |
|------|------|
| 프로젝트명 | 투표 서비스 관리자 웹 |
| 개발 프레임워크 | Next.js |
| UI 라이브러리 | React, Material-UI |
| 스타일링 | Tailwind CSS |
| 메인 접속 경로 | `/admin` |
| 로그인 경로 | `/auth/login` |

## 2. 접근 권한 관리

| 권한 레벨 | 설명 | 접근 가능 기능 |
|----------|------|---------------|
| 시스템 관리자 (system) | 모든 기능에 접근 가능한 최고 관리자 | 모든 기능 |
| 일반 관리자 (admin) | 기본 관리 기능 접근 가능 | 대시보드, 투표 관리, 사용자 관리, 신고 관리 |

## 3. 기능별 정의

### 3.1 대시보드

| 기능 ID | 기능명 | 경로 | 설명 | 비고 |
|---------|--------|------|------|------|
| DASH-01 | 대시보드 메인 | `/admin/pages/dashboard` | 서비스 전반의 통계 및 현황 파악 | 투표 현황, 사용자 수, 시스템 상태 등을 한눈에 확인 가능 |

### 3.2 투표 관리

| 기능 ID | 기능명 | 경로 | 설명 | 비고 |
|---------|--------|------|------|------|
| VOTE-01 | 투표 목록 조회 | `/admin/pages/votes` | 전체 투표 목록 및 상태 조회 | 제목, 표시 순서, 콘텐츠 유형, 공개 여부, 시작/종료 시간, 투표 수, 댓글 수, 등록일 등 표시 |
| VOTE-02 | 투표 추가 | `/admin/pages/votes/add` | 새로운 투표 생성 | 제목, 태그, 시작/종료 일시, 콘텐츠 유형, 참여 방법, 인원 제한 등 설정 |
| VOTE-03 | 투표 상세 정보 | `/admin/pages/votes/detail/[voteIdx]` | 특정 투표의 상세 정보 조회 및 관리 | 투표 정보, 통계, 설정 변경 기능 제공 |
| VOTE-04 | 투표 콘텐츠 관리 | `/admin/pages/votes/detail/[voteIdx]/content` | 투표 콘텐츠 관리 | 이미지 또는 텍스트 형태의 투표 옵션 관리 |
| VOTE-05 | 투표 JSON 데이터 | `/admin/pages/votes/detail/[voteIdx]/json` | 투표 데이터 JSON 형식 조회 | 디버깅 및 데이터 검증용 |

### 3.3 사용자 관리

| 기능 ID | 기능명 | 경로 | 설명 | 비고 |
|---------|--------|------|------|------|
| USER-01 | 사용자 목록 조회 | `/admin/pages/users` | 전체 사용자 목록 및 상태 조회 | 사용자 ID, 이름, 이메일, 가입일, 상태 등 표시 |
| USER-02 | 사용자 상세 정보 | `/admin/pages/users/detail/[userId]` | 특정 사용자의 상세 정보 조회 | 개인정보, 활동 내역, 투표 참여 이력 등 확인 |
| USER-03 | 사용자 권한 관리 | `/admin/pages/users/detail/[userId]/auth` | 사용자 권한 수정 | 권한 레벨 변경, 접근 제한 설정 등 |
| USER-04 | 사용자 차단 관리 | `/admin/pages/users/detail/[userId]/block` | 사용자 차단 설정 | 서비스 이용 제한 관리 |

### 3.4 신고 관리

| 기능 ID | 기능명 | 경로 | 설명 | 비고 |
|---------|--------|------|------|------|
| ACC-01 | 신고 목록 조회 | `/admin/pages/accuse` | 접수된 신고 내역 조회 | 신고자, 신고 대상, 신고 사유, 접수일 등 표시 |
| ACC-02 | 신고 상세 정보 | `/admin/pages/accuse/detail/[accuseId]` | 특정 신고의 상세 정보 조회 | 신고 내용, 증빙 자료, 처리 상태 등 확인 |
| ACC-03 | 신고 처리 | `/admin/pages/accuse/detail/[accuseId]/process` | 신고 건에 대한 처리 | 검토, 승인, 거부 등의 처리 수행 |

### 3.5 시스템 관리

| 기능 ID | 기능명 | 경로 | 설명 | 비고 |
|---------|--------|------|------|------|
| SYS-01 | 카테고리 관리 | `/admin/pages/system/category` | 투표 카테고리 설정 | 카테고리 추가, 수정, 삭제, 우선순위 설정 |
| SYS-02 | 연관 검색어 관리 | `/admin/pages/system/searchWords` | 검색 관련 키워드 설정 | 연관 검색어 추가, 수정, 삭제, 우선순위 설정 |
| SYS-03 | 이메일 템플릿 설정 | `/admin/pages/system/mt_email_login` | 이메일 로그인 템플릿 관리 | 템플릿 수정, 미리보기, 적용 |

## 4. 데이터 모델

### 4.1 주요 데이터 모델

| 모델명 | 파일 경로 | 주요 속성 | 설명 |
|--------|-----------|-----------|------|
| VoteModel | `/src/models/vote/VoteModel.ts` | title, tags, tsVoteStart, tsVoteEnd, visible, contentType, joinType 등 | 투표 관련 데이터 구조 정의 |
| UserModel | `/src/models/users/UserModel.ts` | userId, userName, email, userLevel 등 | 사용자 정보 및 권한 데이터 구조 |
| CommentModel | `/src/models/vote/CommentModel.ts` | voteIdx, userId, content, createdTs 등 | 투표에 대한 댓글 데이터 구조 |
| VoteOption | `/src/models/vote/VoteOption.ts` | label, title, text, photo, votedCount 등 | 투표 옵션 데이터 구조 |

## 5. 기술적 특징

| 항목 | 설명 |
|------|------|
| 상태 관리 | React Hooks 기반 (useVote, useVoteList, useUser 등) |
| API 통신 | RESTful API를 통한 서버 통신 (ApiService 활용) |
| 인증 방식 | 토큰 기반 인증 (access_token) |
| 레이아웃 | 반응형 디자인 (AdmLayout 컴포넌트 활용) |
| 데이터 표시 | 테이블 기반 리스트 및 상세 페이지 (TwTable, TableContainer 활용) |

## 6. 기능 맵

```
관리자 웹
├── 로그인 (/auth/login)
├── 대시보드 (/admin/pages/dashboard)
├── 투표 관리 (/admin/pages/votes)
│   ├── 투표 추가 (/add)
│   └── 투표 상세 (/detail/[voteIdx])
│       ├── 콘텐츠 관리 (/content)
│       └── JSON 데이터 (/json)
├── 사용자 관리 (/admin/pages/users)
│   └── 사용자 상세 (/detail/[userId])
├── 신고 관리 (/admin/pages/accuse)
│   └── 신고 상세 (/detail/[accuseId])
└── 시스템 관리 (/admin/pages/system)
    ├── 카테고리 관리 (/category)
    ├── 연관 검색어 관리 (/searchWords)
    └── 이메일 템플릿 설정 (/mt_email_login)
```

---
