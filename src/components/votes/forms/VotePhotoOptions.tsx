import { Stack } from "@mui/material"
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
} from "@mui/material";
import { PhotoCamera, Preview } from "@mui/icons-material";
import { styled } from "@mui/system";
import React from "react";
import { useVote } from "@/hooks/useVote";
import { IVoteOpt } from "@/models/vote/VoteModel";
import { VotePhoto } from "./VotePhoto";

export const VotePhotoOptions = () => {
    const TAG = "VotePhotoOptions:";

    const {
        voteModel,
    } = useVote();

    const options = [
        voteModel.opt1,
        voteModel.opt2,
    ]

    return (
        <Stack spacing={2}
            direction={"row"}
            style={{
                width: "100%",
                display: "flex",
            }}
        >
            {options.map((option, index) => (
                <VotePhoto
                    key={index}
                    opt={option}
                />
            ))}
        </Stack>
    );
}