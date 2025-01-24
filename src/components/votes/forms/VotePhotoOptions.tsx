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
                        <Typography variant="h6" gutterBottom>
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
                            {option.content ? (
                                <Image
                                    src={option.content}
                                    alt={`Option ${index + 1}`}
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
                                    <VisuallyHiddenInput type="file" accept="image/*" />
                                </Button>
                            )}
                        </Box>
                    </CardContent>
                </Card>
            ))}
        </Stack>
    );
}