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

export const VotePhoto = (
    props: {
        opt: IVoteOpt;
    }
) => {
    const TAG = "VotePhoto:";

    const fileInputRef = React.useRef<HTMLInputElement>(null);
    const [imgSrc, set_imgSrc] = React.useState(props.opt.photoLocal);

    console.log(TAG, { props });

    // const [options, setOptions] = React.useState([
    //     { type: "image", content: "", text: "" },
    //     { type: "image", content: "", text: "" },
    // ]);
    // const options = [
    //     voteModel.opt1,
    //     voteModel.opt2,
    // ]

    const handleFileChange = (e) => {
        const ftag = `${TAG}handleFileChange(),`;

        if (e.target.files?.length > 0) {
            const file = e.target.files[0];
            console.log(ftag, { file });
            props.opt.photoLocal = URL.createObjectURL(file);
            set_imgSrc(props.opt.photoLocal);
        }
    };

    return (

        <Card
            variant="outlined"
            style={{
                width: "100%",
            }}
        >
            <CardContent>
                <Typography variant="h6" gutterBottom>
                    {props.opt.title}
                </Typography>
                <Box
                    sx={{
                        height: 200,
                        border: "1px dashed grey",
                        display: "flex",
                        justifyContent: "center",
                        alignItems: "center",
                        mb: 2,
                        width: "100%",
                    }}
                >
                    {imgSrc ? (
                        <Image
                            src={imgSrc}
                            alt={props.opt.title}
                            width={200}
                            height={200}
                            objectFit="cover"
                        />
                    ) : (
                        <Button
                            component="label"
                            variant="contained"
                            startIcon={<PhotoCamera />}
                        >
                            사진 업로드
                            <input
                                onChange={(e) => {
                                    handleFileChange(e);
                                }}
                                multiple={false}
                                ref={fileInputRef}
                                type='file'
                                accept="images/*"
                                hidden
                            />
                            {/* <VisuallyHiddenInput type="file" accept="image/*" /> */}
                        </Button>
                    )}
                </Box>
            </CardContent>
        </Card>
    );
}