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
import { TipTapEditor } from "@/components/editor/TipTapEditor";

const VisuallyHiddenInput = styled("input")`
  clip: rect(0 0 0 0);
  clip-path: inset(50%);
  height: 1px;
  overflow: hidden;
  position: absolute;
  white-space: nowrap;
  width: 1px;
`;


export const VoteTextOptions = () => {
    const [options, setOptions] = React.useState([
        { type: "image", content: "", text: "" },
        { type: "image", content: "", text: "" },
    ]);
    return (
        <Stack spacing={2}
            direction={"row"}
            style={{
                width: "100%",
                display: "flex",
            }}
        >
            {options.map((option, index) => (
                <Card
                    key={index}
                    variant="outlined"
                    style={{
                        width: "100%",
                    }}
                >
                    <CardContent>
                        <TipTapEditor 
                        title={`옵션 ${index + 1}`}
                        />
                        {/* <Typography variant="h6" gutterBottom>
                            옵션 {index + 1}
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
                        </Box> */}
                    </CardContent>
                </Card>
            ))}
        </Stack>
    );
}