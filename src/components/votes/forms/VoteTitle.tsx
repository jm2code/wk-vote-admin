"use client";

import { useState } from "react";
import {
    TextField,
    Box,
    Button,
    Stack,
} from "@mui/material";
import { useStepperVote } from "./useStepperVote";


export const VoteTitle = () => {
      const {
        activeStep,
        handleNext,
        handleBack,
        handleReset,
      } = useStepperVote();
    const [title, setTitle] = useState("");
    return (
        <Stack spacing={2}>
            <TextField
                fullWidth
                label="투표 제목"
                value={title}
                onChange={(e) => setTitle(e.target.value)}
                placeholder="예: 오늘 먹고 싶은 음식은?"
                sx={{ mb: 3 }}
                inputProps={{ maxLength: 30 }}
            />
            <Box sx={{ mb: 2 }}>
                <Button
                    variant="contained"
                    onClick={handleNext}
                    sx={{ mt: 1, mr: 1 }}
                >
                    다음
                </Button>
            </Box>
        </Stack>
    )
}