import React from "react";
import { useAccuse } from "@/hooks/useAccuse";
import { VoteCardLoader } from "../votes/list/VoteCardLoader";
import { CommentLoader } from "../votes/comment/CommentLoader";
import { Card, CardContent, Divider, Stack, Typography } from "@mui/material"

export const AccusedTarget = () => {
    const TAG = 'AccusedTarget:';
    const {
        accuseModel,
    } = useAccuse();

    return (
        <Card variant="outlined"
            style={{
                minWidth: '400px'
            }}
        >
            <CardContent>
                <Typography variant="h6"
                    style={{
                        margin: '1rem',
                    }}
                >신고 대상</Typography>
                <Divider />
                <Stack spacing={2}>
                    <VoteCardLoader voteIdx={accuseModel.comment.attrs.modelIdx} />
                    <Divider />
                    <CommentLoader commentIdx={accuseModel.attrs.modelIdx} />
                </Stack>
            </CardContent>
        </Card>
    )
}