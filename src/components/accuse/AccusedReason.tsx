import React from "react";
import { useAccuse } from "@/hooks/useAccuse";
import { Card, CardContent, Divider, Stack, Typography } from "@mui/material"

export const AccusedReason = () => {
    const TAG = 'AccusedReason:';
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
                >신고 사유</Typography>
                <Divider />
                <Stack spacing={2}
                    style={{
                        margin: '1rem',
                    }}
                >
                    {accuseModel.getColumnValue('reason')}
                </Stack>
            </CardContent>
        </Card>
    )
}