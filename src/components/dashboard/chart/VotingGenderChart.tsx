import { Card, Paper, Stack } from "@mui/material";
import React from "react";
import ApiService from "@/service/api.service";
import { ClSpinner } from "@/components/spinner/ClSpinner";
import _ from 'lodash';
import { DefaultizedPieValueType } from '@mui/x-charts/models';
import { PieChart, pieArcLabelClasses } from '@mui/x-charts/PieChart';

export const VotingGenderChart = () => {
    //////////
    const TAG = 'VotingGenderChart:';
    //////////

    const [charData, set_charData] = React.useState<any[]>();
    const [total, set_total] = React.useState<number>();

    React.useEffect(() => {
        // console.log(TAG, 'userCount', userCount);
        loadItems();
    }, []);

    const loadItems = async () => {
        const ftag = `${TAG}loadItems(),`;
        try {
            const res = await ApiService.inst.reqSummaryCmd('summary_voting_gender');
            // console.log(ftag, { res });

            if (res.result) {
                const data = [];
                let total = 0;
                for (const item of res.result) {
                    if (item._id === 'F') {
                        data.push({ label: '여성', value: item.count, color: '#FF4042' });                        
                    } else if (item._id === 'M') {
                        data.push({ label: '남성', value: item.count, color: '#0088FE' });
                    }
                    total += item.count;
                }
                set_total(total);
                set_charData(data);
            }
        } catch (err) {
            console.log(ftag, { err });
        }
    }

    const sizing = {
        margin: { right: 5 },
        width: 350,
        height: 200,
        legend: { hidden: false },
    };

    const getArcLabel = (params: DefaultizedPieValueType) => {
        const ftag = `${TAG}getArcLabel(),`;
        // console.log(ftag, { params });
        const percent = params.value / total;
        return `${(percent * 100).toFixed(0)}%`;
    };

    if (!charData) {
        return <ClSpinner />;
    }
    // console.log(TAG, { labels });
    return (
        <Paper variant="outlined"
            className="mx-auto w-[400px] h-[200px] flex max-w-xs flex-col gap-y-4 p-4 justify-center items-center"
        >
            <PieChart
                series={[
                    {
                        outerRadius: 80,
                        data: charData,
                        arcLabel: getArcLabel,
                    },
                ]}
                sx={{
                    [`& .${pieArcLabelClasses.root}`]: {
                        fill: 'white',
                        fontSize: 14,
                    },
                }}
                {...sizing}
            />
        </Paper>
    );

}