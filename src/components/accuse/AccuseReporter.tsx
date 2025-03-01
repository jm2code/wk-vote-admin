import React from "react";
import { useAccuse } from "@/hooks/useAccuse";
import { Card, CardContent, Divider, Stack, Typography } from "@mui/material"
import { UserLink } from "../users/UserLink";

export const AccuseReporter = () => {
    const TAG = 'AccuseReporter:';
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
                >신고자</Typography>
                <Divider />
                <Stack spacing={2}
                    style={{
                        margin: '1rem',
                    }}
                >
                    <UserLink user={accuseModel.reporter} />
                </Stack>
            </CardContent>
        </Card>

    )
}