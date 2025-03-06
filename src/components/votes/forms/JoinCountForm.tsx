"use client";


import { useVote } from "@/hooks/useVote";
import { LimitGenderEdit } from "./LimitGenderEdit";
import { LimitAgeEdit } from "./LimitAgeEdit";
import { Divider } from "@mui/material";


export const JoinCountForm = () => {


    const {
        voteModel,
        setValid,
    } = useVote();

    return (

        <div className="space-y-6">
            <Divider />
            <div className="space-y-2">
                <div className="flex items-center justify-between">
                    <h3 className="text-base font-medium">남녀로 제한</h3>
                </div>
                <LimitGenderEdit />
            </div>
            <Divider />
            <div className="space-y-2">
                <div className="flex items-center justify-between">
                    <h3 className="text-base font-medium">연령대로 제한</h3>
                </div>
                <LimitAgeEdit
                    onChanged={() => { }}
                />
            </div>
            <Divider />
            <p className="text-sm text-right text-gray-500 ">
                남녀별 합계와 연령대별 합계가 동일해야 합니다.
            </p>
            <Divider />
        </div>
    )
}