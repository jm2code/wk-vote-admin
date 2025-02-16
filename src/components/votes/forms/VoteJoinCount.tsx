"use client";

import React, { useState, useEffect } from "react";
import {
    TextField,
    Box,
    Button,
    Stack,
    Card,
    CardContent,
    Typography,
    Table,
    TableBody,
    TableCell,
    TableContainer,
    TableHead,
    TableRow,
    Paper,
    FormGroup,
    FormControlLabel,
    Switch,
    Zoom,
    Collapse,
    Fade
} from "@mui/material";
import { useStepperVote } from "./useStepperVote";
import { JoinCountForm } from "./JoinCountForm";
import { useVote } from "@/hooks/useVote";
import { LoadingButton } from "@mui/lab";
import { useSnackbar } from "@/provider/snackbar.provider";
import { useRouter } from "next/navigation";
import MenuConfig from "@/config/MenuConfig";

interface AgeGroupCount {
    male: number;
    female: number;
    total: number;
}

export const VoteJoinCount = (
    props: {
        editMode?: boolean,
    }
) => {
    const TAG = 'VoteJoinCount:';
    const {
        handleBack,
    } = useStepperVote();

    const {
        voteModel,
        voteValid,
        setValid,
        setValue,
        isLoading,
        vote_create,
    } = useVote();

    const [hasJoinLimit, set_hasJoinLimit] = React.useState(voteModel.attrs.hasJoinLimit);
    const sb = useSnackbar();
    const router = useRouter();


    const onClickSubmit = async () => {
        const ftag = `${TAG}onClickSubmit,`;
        try {
            console.log(ftag, 'voteModel=', voteModel);
            const res = await vote_create();
            if (res) {
                router.replace(MenuConfig.Cfg.votes.path);
                sb('투표가 등록되었습니다.', 'success');
            }

        } catch (err) {
            console.log(ftag, { err });
        }
    }

    return (
        <Stack spacing={2}>
            <FormGroup>
                <FormControlLabel control={<Switch value={hasJoinLimit === 'Y'}
                    onChange={(e) => {
                        voteModel.attrs.hasJoinLimit = e.target.checked ? 'Y' : 'N';
                        set_hasJoinLimit(voteModel.attrs.hasJoinLimit);
                        setValid('joinCountLimit');
                    }}
                />}
                    label={hasJoinLimit === 'Y' ? '참여 인원 지정' : '지정하지 않음'} />
            </FormGroup>

            <Collapse in={hasJoinLimit === 'Y'} timeout={hasJoinLimit === 'Y' ? 600 : 300} collapsedSize={0}>
                <div>
                    <JoinCountForm />
                </div>
            </Collapse>

            {
                !props.editMode &&
                <Fade in>
                    <Box sx={{ mb: 2 }}>
                        <LoadingButton
                            variant="contained"
                            onClick={onClickSubmit}
                            sx={{ mt: 1, mr: 1 }}
                            loading={isLoading}
                            disabled={!voteValid.joinCountLimit}
                        >
                            등록
                        </LoadingButton>
                        <Button
                            onClick={handleBack}
                            sx={{ mt: 1, mr: 1 }}
                        >
                            뒤로
                        </Button>
                    </Box>
                </Fade>
            }
        </Stack>
    )
}