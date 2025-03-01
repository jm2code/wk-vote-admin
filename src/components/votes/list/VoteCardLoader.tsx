'use client'

import React from "react";
import { VoteModel } from "@/models/vote/VoteModel";
import { VoteCard } from "./VoteCard";
import VoteService from "@/service/VoteService";
import { ClSpinner } from "@/components/spinner/ClSpinner";


export const VoteCardLoader = (
    props: {
        voteIdx: string;
    }
) => {
    const TAG = 'VoteCardLoader:';

    const [voteModel, set_voteModel] = React.useState<VoteModel>(undefined);

    React.useEffect(() => {
        if (!voteModel) {
            loadItem();
        }
    }, []);

    const loadItem = async () => {
        const ftag = `${TAG}loadItem(),`;
        try {
            if (voteModel) {
                return;
            }
            const res = await VoteService.inst.vote_get(props.voteIdx);
            if (res) {
                set_voteModel(res);
            }
        } catch (err) {
            console.log(ftag, { err });
        }
    }

    return (
        <>
            {
                voteModel ?
                    <div>
                        <VoteCard voteModel={voteModel} />
                    </div>
                    :
                    <div>
                        <ClSpinner />
                    </div>
            }
        </>
    )
}