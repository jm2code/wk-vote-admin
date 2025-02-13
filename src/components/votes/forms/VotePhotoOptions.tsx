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

const VisuallyHiddenInput = styled("input")`
  clip: rect(0 0 0 0);
  clip-path: inset(50%);
  height: 1px;
  overflow: hidden;
  position: absolute;
  white-space: nowrap;
  width: 1px;
`;


export const VotePhotoOptions = () => {
    const TAG = "VotePhotoOptions:";

    const {
        voteModel,
        onChanged,
    } = useVote();
    const fileInputRef = React.useRef<HTMLInputElement>(null);

    // const [options, setOptions] = React.useState([
    //     { type: "image", content: "", text: "" },
    //     { type: "image", content: "", text: "" },
    // ]);
    const options = [
        voteModel.opt1,
        voteModel.opt2,
    ]

    const handleFileChange = (e, opt: IVoteOpt) => {
        const ftag = `${TAG}handleFileChange(),`;

        if (e.target.files?.length > 0) {
            const file = e.target.files[0];
            console.log(ftag, { file });
            opt.photoLocal = URL.createObjectURL(file);
        }
    };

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