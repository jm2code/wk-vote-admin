"use client";

import React, { useState } from "react";
import {
  TextField,
  Box,
  Button,
  Stack,
} from "@mui/material";
import { useStepperVote } from "./useStepperVote";
import { VoteStart } from "./VoteStart";
import { VoteEnd } from "./VoteEnd";
import { VoteResult } from "./VoteResult";


export const VoteSettings = () => {
  const TAG = 'VoteSettings:';
  const {
    activeStep,
    handleNext,
    handleBack,
    handleReset,
  } = useStepperVote();

  const onNext = () => {  
    
  }

  return (
    <Stack spacing={2}>
      <Stack direction={'row'} spacing={2}>
        <VoteStart />
        <VoteEnd />
        <VoteResult />
      </Stack>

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