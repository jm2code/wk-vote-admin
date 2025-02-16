"use client";

import { useState } from "react";
import Image from "next/image";
import {
    TextField,
    Box,
    Typography,
    Button,
    Card,
    CardContent,
    Grid,
    Switch,
    FormControlLabel,
    Chip,
    InputAdornment,
    FormControl,
    Select,
    MenuItem,
    Stack,
} from "@mui/material";
import { PhotoCamera, Preview } from "@mui/icons-material";
import { styled } from "@mui/system";
import { useStepperVote } from "./useStepperVote";
import * as React from 'react';
import Tabs from '@mui/material/Tabs';
import Tab from '@mui/material/Tab';
import PhoneIcon from '@mui/icons-material/Phone';
import FavoriteIcon from '@mui/icons-material/Favorite';
import PersonPinIcon from '@mui/icons-material/PersonPin';
import { VoteModel } from "@/models/vote/VoteModel";
import { LoadingButton, TabContext, TabPanel } from "@mui/lab";
import { VotePhotoOptions } from "./VotePhotoOptions";
import { VoteTextOptions } from "./VoteTextOptions";
import PhotoIcon from '@mui/icons-material/Photo';
import TextFieldsIcon from '@mui/icons-material/TextFields';
import { useVote } from "@/hooks/useVote";
import { ClLoader } from "@/components/spinner/ClLoader";
import { CuFileService } from "@/service/CuFile.service";
import { FileResource } from "@/models/base/FileResource";
import VoteService from "@/service/VoteService";

export const VoteContentEdit = () => {
    const TAG = 'VoteContentEdit:';
    const {
        voteModel,
        voteValid,
        isLoading,
        vote_update,
        onChanged,
    } = useVote();

    // const [value, setValue] = React.useState(VoteModel.ContentType.photo);

    console.log(TAG, { voteModel });

    const handleChange = (event: React.SyntheticEvent, newValue: string) => {
        // setValue(newValue);
        onChanged('contentType', newValue);
    };

    const onSubmit = async () => {
        const ftag = `${TAG}onSubmit(),`;
        try {
            if (voteModel.attrs.contentType === VoteModel.ContentType.photo) {
                await VoteService.inst.uploadPhoto(voteModel)
            }
            const body = {
                contentType: voteModel.attrs.contentType,
                data: {
                    voteOptions: {
                        opt1: voteModel.opt1.attrs,
                        opt2: voteModel.opt2.attrs,
                    }
                }
            }
            console.log(ftag, { body });
            await vote_update(body);
        } catch (err) {
            console.log(ftag, { err });
        }
    }

    if (!voteModel) {
        return <ClLoader />
    }

    return (
        <Card variant="outlined">
            <CardContent>
                <Stack spacing={2}>
                    <TabContext value={voteModel.attrs.contentType}>
                        <Tabs value={voteModel.attrs.contentType} onChange={handleChange}
                            variant="fullWidth"
                        >
                            <Tab icon={<PhotoIcon />}
                                iconPosition="start"
                                value={VoteModel.ContentType.photo}
                                label={VoteModel.ContentTypeName.photo} />
                            <Tab icon={<TextFieldsIcon />}
                                iconPosition="start"
                                value={VoteModel.ContentType.text}
                                label={VoteModel.ContentTypeName.text} />
                        </Tabs>
                        <TabPanel
                            value={VoteModel.ContentType.photo}
                        >
                            <VotePhotoOptions />
                        </TabPanel>
                        <TabPanel
                            value={VoteModel.ContentType.text}
                        >
                            <VoteTextOptions />
                        </TabPanel>
                    </TabContext>
                    <Box sx={{
                        display: 'flex',
                        width: '100%',
                        justifyContent: 'flex-end',
                    }}>
                        <LoadingButton
                            variant="contained"
                            onClick={onSubmit}
                            sx={{
                                width: '150px',
                            }}
                            loading={isLoading}
                            disabled={!voteValid.contentType}
                        >
                            저장
                        </LoadingButton>
                    </Box>
                </Stack>
            </CardContent>
        </Card>
    )
}