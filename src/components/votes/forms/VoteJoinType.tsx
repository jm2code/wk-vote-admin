"use client";

import { useState } from "react";
import {
    TextField,
    Box,
    Button,
    Stack,
} from "@mui/material";
import {
    FormControl,
    Select,
    MenuItem,
  } from "@mui/material";
  
import { useStepperVote } from "./useStepperVote";


export const VoteJoinType = () => {
    const {
        activeStep,
        handleNext,
        handleBack,
        handleReset,
    } = useStepperVote();

    const [participationType, setParticipationType] = useState("public");
    const [password, setPassword] = useState("");
    
    return (
        <Stack spacing={2}>
          <FormControl fullWidth sx={{ mb: 3 }}>
            <Select
              value={participationType}
              onChange={(e) => setParticipationType(e.target.value as string)}
              displayEmpty
            >
              <MenuItem value="public">전체 공개</MenuItem>
              <MenuItem value="password">비밀번호 설정</MenuItem>
              <MenuItem value="link">링크로만 참여 가능</MenuItem>
            </Select>
            {participationType === "password" && (
              <TextField
                sx={{ mt: 2 }}
                type="password"
                label="비밀번호 설정"
                value={password}
                onChange={(e) => setPassword(e.target.value)}
              />
            )}
          </FormControl>
            <Box sx={{ mb: 2 }}>
                <Button
                    variant="contained"
                    onClick={handleNext}
                    sx={{ mt: 1, mr: 1 }}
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