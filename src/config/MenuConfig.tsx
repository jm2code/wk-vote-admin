import { UserModel } from "@/models/users/UserModel";
import DashboardIcon from '@mui/icons-material/Dashboard';
import ManageAccountsIcon from '@mui/icons-material/ManageAccounts';
import PeopleIcon from '@mui/icons-material/People';
import ArticleIcon from '@mui/icons-material/Article';
import DomainIcon from '@mui/icons-material/Domain';
import LiveTvIcon from '@mui/icons-material/LiveTv';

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
                }
            },
        },
        sites: {
            title: '현장 관리',
            path: '/admin/pages/sites',
            icon: <DomainIcon />,
            children: {
                add: {
                    title: '새 현장 등록',
                },
                detail: {
                    title: '현장 관리',
                    path: '/admin/pages/sites/detail',
                    children: {
                        info: {
                            title: '현장 정보',
                            key: 'info',
                        },
                        cctv: {
                            title: 'CCTV 관리',
                            key: 'cctv',
                            children: {
                                add: {
                                    title: 'CCTV 추가',
                                },
                                edit: {
                                    title: 'CCTV 정보',
                                },
                            }
                        },
                        timelapse: {
                            title: '타임랩스 영상 관리',
                            key: 'timelapse',
                            children: {
                                add: {
                                    title: '타임랩스 영상 추가',
                                },
                                edit: {
                                    title: '타임랩스 영상 정보',
                                },
                            }
                        },
                        inspection: {
                            title: '현장 실사 영상 관리',
                            key: 'inspection',
                            children: {
                                add: {
                                    title: '실사 영상 추가',
                                },
                                edit: {
                                    title: '실사 영상 정보',
                                },
                            }
                        },
                        supervision: {
                            title: '감리 검측 영상 관리',
                            key: 'supervision',
                            children: {
                                add: {
                                    title: '감리 검측 영상 추가',
                                },
                                edit: {
                                    title: '영상 정보',
                                },
                            }
                        },
                        photos: {
                            title: '현장 사진 갤러리',
                            key: 'photos',
                            children: {
                                add: {
                                    title: '현장 사진 추가',
                                },
                                edit: {
                                    title: '현장 사진 정보',
                                },
                            }
                        },
                        daily: {
                            title: '작업일보 관리',
                            key: 'daily',
                        },
                        report: {
                            // https://crazyup.monday.com/boards/7722160581/pulses/8166268228
                            title: '기성실사 보고서 관리',
                            key: 'report',
                            children: {
                                add: {
                                    title: '문서 등록',
                                },
                            }
                        },
                        documents: {
                            title: '시공사 서류 관리',
                            key: 'documents',
                            children: {
                                add: {
                                    title: '문서 등록',
                                },
                                edit: {
                                    title: '자료실 문서 정보',
                                },
                            }
                        },
                    },
                },
            },
        },
        cctvs: {
            title: 'CCTV 관리',
            path: '/admin/pages/cctvs',
            icon: <LiveTvIcon />,
        },
        documents: {
            title: '공통 자료실',
            path: '/admin/pages/documents',
            icon: <ArticleIcon />,
            children: {
                add: {
                    title: '문서 등록',
                },
            }
        },
    }


    static getMenus = (userLevel?: string) => {
        return [
            MenuConfig.Cfg.votes,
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


