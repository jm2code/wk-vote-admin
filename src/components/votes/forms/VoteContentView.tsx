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
    Paper,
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

export const VoteContentView = () => {
    const TAG = 'VoteContentView:';

    const {
        voteModel,
        onChanged,
    } = useVote();

    // const [value, setValue] = React.useState(VoteModel.ContentType.photo);
    console.log(TAG, 'voteModel=', voteModel);

    const contents = [
        voteModel.opt1,
        voteModel.opt2,
    ]

    return (
        <Card variant="outlined">
            <CardContent>
                <Stack spacing={2}>
                    {
                        voteModel.attrs.contentType === VoteModel.ContentType.photo ?
                            <Stack spacing={2} direction={'row'}>
                                {
                                    contents.map((opt, idx) =>
                                        <div                                     
                                            key={idx}
                                            style={{
                                                width: "50%",
                                                minHeight: "200px",
                                                background: "#fff",
                                            }}
                                        >
                                            <img
                                                src={opt.frPhoto?.fileUrl}
                                                alt="Customer Logo"
                                                height={0}
                                                width={0}
                                                style={{
                                                    width: "100%",
                                                    height: "200px",
                                                    objectFit: "cover",
                                                }}
                                            />
                                        </div>
                                    )
                                }
                            </Stack>
                            :
                            <Stack spacing={2} direction={'row'}>
                                {
                                    contents.map((opt, idx) =>
                                        <Paper elevation={0}
                                            key={idx}
                                            style={{
                                                width: "50%",
                                                border: "1px solid #ccc",
                                                borderRadius: "8px",
                                                padding: "16px",
                                                minHeight: "200px",
                                                background: "#fff",
                                                boxShadow: "0 2px 4px rgba(0,0,0,0.05)",
                                            }}
                                        >
                                            <div dangerouslySetInnerHTML={{ __html: opt.attrs.contents }} />
                                        </Paper>
                                    )
                                }
                            </Stack>
                    }
                </Stack>
            </CardContent>
        </Card>
    )
}