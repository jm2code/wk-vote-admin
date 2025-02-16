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
import { TabContext, TabPanel } from "@mui/lab";
import { VotePhotoOptions } from "./VotePhotoOptions";
import { VoteTextOptions } from "./VoteTextOptions";
import PhotoIcon from '@mui/icons-material/Photo';
import TextFieldsIcon from '@mui/icons-material/TextFields';
import { useVote } from "@/hooks/useVote";

export const VoteContent = () => {
    const {
        activeStep,
        handleNext,
        handleBack,
        handleReset,
    } = useStepperVote();

    const {
        voteModel,
        onChanged,
        voteValid,
    } = useVote();

    // const [value, setValue] = React.useState(VoteModel.ContentType.photo);

    const handleChange = (event: React.SyntheticEvent, newValue: string) => {
        // setValue(newValue);
        onChanged('contentType', newValue);
    };
    return (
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
            <Box sx={{ mb: 2 }}>
                <Button
                    variant="contained"
                    onClick={handleNext}
                    sx={{ mt: 1, mr: 1 }}
                    disabled={!voteValid.contentType}
                >
                    다음
                </Button>
                <Button
                    onClick={handleBack}
                    sx={{ mt: 1, mr: 1 }}
                >
                    뒤로
                </Button>
            </Box>
        </Stack>
    )
}