import { Card, Paper, Stack } from "@mui/material";
import React from "react";
import ApiService from "@/service/api.service";
import { ClSpinner } from "@/components/spinner/ClSpinner";
import _ from 'lodash';
import { BarChart } from '@mui/x-charts/BarChart';
import { AgeGroupNames } from "@/models/vote/IAgeGroup";


export const VoteTagsChart = () => {
    //////////
    const TAG = 'VoteTagsChart:';
    //////////


    // const [items, set_items] = React.useState<any>();
    const [labels, set_labels] = React.useState<string[]>();
    const [counts, set_counts] = React.useState<number[]>();

    React.useEffect(() => {
        // console.log(TAG, 'userCount', userCount);
        loadItems();
    }, []);

    const loadItems = async () => {
        const ftag = `${TAG}loadItems(),`;
        try {
            const res = await ApiService.inst.reqSummaryCmd('summary_vote_tags');
            // console.log(ftag, { res });
            if (res.result) {
                // let items = res.result.filter((item: any) => item._id);
                // items = items.sort((a: any, b: any) => {
                //     return a._id > b._id;
                // });
                // items = _.sortBy(items, '_id');
                const items = res.result;
                // console.log(ftag, { items });
                set_counts(items.map((item: any) => item.count));
                set_labels(items.map((item: any) => item.tag));
            }
        } catch (err) {
            console.log(ftag, { err });
        }
    }

    if (!counts) {
        return <ClSpinner />;
    }
    // console.log(TAG, { labels });
    return (
        <Paper variant="outlined"
            className="mx-auto w-full h-[200px] flex flex-col gap-y-4 p-4 justify-center items-center"
        >
            <BarChart
                // width={'100%'}
                height={200}
                series={[
                    { data: counts, label: '카테고리별 투표 개수', id: 'VoteTagsChart' },
                ]}
                xAxis={[{
                    data: labels, scaleType: 'band', colorMap: {
                        type: 'ordinal',
                        values: labels,
                        colors: ['#003f5c', '#58508d', '#bc5090', '#ff6361', '#ffa600', 'blue', 'red', 'blue']
                    }
                }]}
            />
        </Paper>
    );

}