'use client'

import React from "react";
import { ClSpinner } from "@/components/spinner/ClSpinner";
import CommentService from "@/service/CommentService";
import { CommentModel } from "@/models/vote/CommentModel";
import { CommentItem } from "./CommentItem";


export const CommentLoader = (
    props: {
        commentIdx: string;
    }
) => {
    const TAG = 'CommentLoader:';

    const [model, set_model] = React.useState<CommentModel>(undefined);

    React.useEffect(() => {
        if (!model) {
            loadItem();
        }
    }, []);

    const loadItem = async () => {
        const ftag = `${TAG}loadItem(),`;
        try {
            if (model) {
                return;
            }
            const res = await CommentService.inst.comment_get(props.commentIdx);
            if (res) {
                set_model(res);
            }
        } catch (err) {
            console.log(ftag, { err });
        }
    }

    return (
        <>
            {
                model ?
                    <div>
                        <CommentItem comment={model} />
                    </div>
                    :
                    <div>
                        <ClSpinner />
                    </div>
            }
        </>
    )
}