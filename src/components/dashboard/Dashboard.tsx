import { Card, Paper, Stack } from "@mui/material";
import React from "react";
import { DashboardItem } from "./DashboardItem";
import ApiService from "@/service/api.service";
import { ClLoader } from "../spinner/ClLoader";
import { UserModel } from "@/models/users/UserModel";
import { VoteModel } from "@/models/vote/VoteModel";
import { VotingAgChart } from "./chart/VotingAgChart";
import { VotingGenderChart } from "./chart/VotingGenderChart";
import { VoteTagsChart } from "./chart/VoteTagsChart";
import Link from "next/link";
import MenuConfig from "@/config/MenuConfig";


export const Dashboard = () => {
    //////////
    const TAG = 'Dashboard';
    //////////

    // const {
    //     userCount,
    //     adDeliverCount,
    //     photoCertifyCount,
    //     withdrawalCount,
    //     loadCounts,
    // } = useDashboard();

    const [totalCounts, set_totalCounts] = React.useState<any>();

    React.useEffect(() => {
        // console.log(TAG, 'userCount', userCount);
        summary_total_count();
    }, []);

    const summary_total_count = async () => {
        const ftag = `${TAG}summary_total_count(),`;
        try {
            const res = await ApiService.inst.reqSummaryCmd('summary_total_count');
            // console.log(ftag, { res });
            if (res.result) {
                set_totalCounts(res.result);
            }
        } catch (err) {
            console.log(ftag, { err });
        }
    }

    if (!totalCounts) {
        return <ClLoader />;
    }

    return (
        <Stack spacing={2} className="w-full p-4">
            <Card variant="outlined" className="w-full p-4">
                <Stack spacing={2}>
                    <div className="text-gray-400 text-[1.1rem] font-bold">
                        회원 통계
                    </div>
                    <Stack spacing={2} direction={'row'}>
                        <Link href={MenuConfig.Cfg.users.path}>
                            <DashboardItem
                                title={'전체 회원 수'}
                                value={'' + totalCounts[UserModel.ModelName]}
                            ></DashboardItem>
                        </Link>
                    </Stack>
                </Stack>
            </Card>
            <Card variant="outlined" className="w-full p-4">
                <Stack spacing={2}>
                    <div className="text-gray-400 text-[1.1rem] font-bold">
                        투표 생성 통계
                    </div>
                    <Stack spacing={2} direction={'row'}>
                        <Link href={MenuConfig.Cfg.votes.path}>
                            <DashboardItem
                                title={'전체 투표 생성 수'}
                                value={'' + totalCounts[VoteModel.ModelName]}
                            ></DashboardItem>
                        </Link>
                        <VoteTagsChart />
                    </Stack>
                </Stack>
            </Card>
            <Card variant="outlined" className="w-full p-4">
                <Stack spacing={2}>
                    <div className="text-gray-400 text-[1.1rem] font-bold">
                        투표 진행 통계
                    </div>

                    <Stack spacing={2} direction={'row'}>
                        <Link href={MenuConfig.Cfg.votes.path}>
                            <DashboardItem
                                title={'전체 투표 실시 횟수'}
                                value={'' + totalCounts['VotingModel']}
                            ></DashboardItem>
                        </Link>

                        <VotingAgChart />
                        <VotingGenderChart />

                    </Stack>
                </Stack>
            </Card>

        </Stack>
    );
}