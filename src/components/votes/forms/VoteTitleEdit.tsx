"use client";

import React, { useState } from "react";
import {
    TextField,
    Box,
    Button,
    Stack,
    Paper,
    InputBase,
    Divider,
    Fade,
} from "@mui/material";
import { useStepperVote } from "./useStepperVote";
import { useVote } from "@/hooks/useVote";
import { ClLoader } from "@/components/spinner/ClLoader";
import { LoadingButton } from "@mui/lab";


export const VoteTitleEdit = () => {

    const {
        voteModel,
        vote_update,
    } = useVote();

    const [title, set_title] = React.useState(voteModel.attrs.title)
    const [modeEdit, set_modeEdit] = React.useState(false)

    if (!voteModel) {
        return <ClLoader />
    }

    return (
        <Paper elevation={0}>
            {
                modeEdit ?
                    <Fade in>
                        <Paper
                            variant="outlined"
                            component="form"
                            sx={{ p: '2px 4px', display: 'flex', alignItems: 'center', width: '100%' }}
                        >
                            <InputBase
                                sx={{ ml: 1, flex: 1 }}
                                inputProps={{}}
                                value={title}
                                onChange={(e) => {
                                    set_title(e.target.value);
                                }}
                            />
                            <Divider sx={{ height: 28, m: 0.5 }} orientation="vertical" />
                            <Stack direction="row" alignItems="center" spacing={1}>
                                <LoadingButton variant="contained"
                                    onClick={() => {
                                        vote_update({ title: title });
                                        set_modeEdit(false);
                                    }}
                                >
                                    저장
                                </LoadingButton>
                                <Button variant="contained"
                                    onClick={() => {
                                        set_modeEdit(false);
                                    }}
                                >
                                    취소
                                </Button>
                            </Stack>
                        </Paper>
                    </Fade>
                    :
                    <Fade in>
                        <Button
                            onClick={() => {
                                set_modeEdit(true);
                            }}
                            style={{
                                textTransform: 'none',
                                fontSize: '1.5rem',
                            }}
                        >
                            {voteModel.attrs.title}
                        </Button>
                    </Fade>
            }

        </Paper>
    )
}