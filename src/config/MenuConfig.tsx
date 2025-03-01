import { UserModel } from "@/models/users/UserModel";
import DashboardIcon from '@mui/icons-material/Dashboard';
import ManageAccountsIcon from '@mui/icons-material/ManageAccounts';
import PeopleIcon from '@mui/icons-material/People';
import ArticleIcon from '@mui/icons-material/Article';
import DomainIcon from '@mui/icons-material/Domain';
import LiveTvIcon from '@mui/icons-material/LiveTv';
import ReportIcon from '@mui/icons-material/Report';

export default class MenuConfig {


    static readonly Cfg = {
        login: {
            path: '/auth/login',
        },
        dashboard: {
            title: '대시보드',
            path: '/admin/pages/dashboard',
            icon: <DashboardIcon />,
        },
        votes: {
            title: '투표 관리',
            path: '/admin/pages/votes',
            icon: <ManageAccountsIcon />,
            children: {
                add: {
                    title: '투표 추가',
                    path: '/admin/pages/votes/add',
                },
                detail: {
                    title: '투표 정보',
                    path: '/admin/pages/votes/detail',
                }
            },
        },
        users: {
            title: '사용자 관리',
            path: '/admin/pages/users',
            icon: <PeopleIcon />,
            children: {
                detail: {
                    title: '사용자 정보',
                    path: '/admin/pages/users/detail',
                }
            },
        },
        accuse: {
            title: '신고 관리',
            path: '/admin/pages/accuse',
            icon: <ReportIcon />,
            children: {
                detail: {
                    title: '신고 정보',
                }
            },
        },
        system: {
            title: '시스템 관리',
            path: '/admin/pages/system',
            icon: <ArticleIcon />,
            children: {
                category: {
                    title: '카테고리 관리',
                },
                searchWords: {
                    key: 'searchWords',
                    title: '연관 검색어 관리',
                },
                mt_email_login: {
                    key: 'mt_email_login',
                    title: '이메일 로그인 템플릿 설정',
                },
            }
        },
        requirement: {
            title: 'Requirement',
            path: '/admin/pages/requirement',
        },
    }


    static getMenus = (userLevel?: string) => {
        return [
            MenuConfig.Cfg.dashboard,
            MenuConfig.Cfg.votes,
            MenuConfig.Cfg.users,
            MenuConfig.Cfg.accuse,
            MenuConfig.Cfg.system,
        ];
        // switch (userLevel) {            
        //     case UserModel.UserLevel.system:
        //         return [
        //             MenuConfig.Cfg.dashboard,
        //             MenuConfig.Cfg.votes,
        //             MenuConfig.Cfg.users,
        //             MenuConfig.Cfg.sites,
        //             MenuConfig.Cfg.cctvs,
        //             MenuConfig.Cfg.documents,
        //         ];
        //     case UserModel.UserLevel.admin:
        //         return [
        //             MenuConfig.Cfg.dashboard,
        //             MenuConfig.Cfg.users,
        //             MenuConfig.Cfg.sites,
        //             MenuConfig.Cfg.cctvs,
        //             MenuConfig.Cfg.documents,
        //         ];
        // }
        // return [];
    }
}


