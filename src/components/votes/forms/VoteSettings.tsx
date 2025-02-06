"use client";

import React, { useState } from "react";
import {
  TextField,
  Box,
  Button,
  Stack,
  Grid,
  FormControlLabel,
  Checkbox,
  Card,
  CardHeader,
  CardContent,
  Typography,
  FormControl,
  FormLabel,
  RadioGroup,
  Radio,
} from "@mui/material";
import { useStepperVote } from "./useStepperVote";


export const VoteSettings = () => {
  const TAG = 'VoteSettings:';
  const {
    activeStep,
    handleNext,
    handleBack,
    handleReset,
  } = useStepperVote();
  const [start, set_start] = React.useState({
    type: 'immediate',
    ts: undefined,
  });
  const [end, set_end] = React.useState({
    type: 'none',
    ts: undefined,
  });
  console.log(TAG, 'start=', start);
  const toggleStartType = () => {
    if (start.type === 'immediate') {
      set_start({ type: 'date', ts: Date.now() });
    } else {
      set_start({ type: 'immediate', ts: undefined });
    }
  }
  const toggleEndType = () => {
    if (end.type === 'none') {
      set_end({ type: 'date', ts: Date.now() });
    } else {
      set_end({ type: 'none', ts: undefined });
    }
  }
  return (
    <Stack spacing={2}>
      <Stack direction={'row'} spacing={2}>
        <Card variant="outlined"
          style={{
            minWidth: '300px',
            minHeight: '200px',
          }}
        >
          <CardContent>
            <Typography component="h2" variant="subtitle2" gutterBottom>
              {'투표 개시'}
            </Typography>
            <Stack
              direction="column"
              sx={{ justifyContent: 'space-between', flexGrow: '1', gap: 1 }}
            >
              <FormControlLabel control={
                <Checkbox
                  checked={start.type === 'immediate'}
                  onChange={toggleStartType} />
              } label="바로 개시"
                style={{
                  minWidth: '200px',
                }}
              />
              {
                start.type === 'date' &&
                <TextField
                  fullWidth
                  label="투표 개시 시간"
                  type="datetime-local"
                  InputLabelProps={{ shrink: true }}
                />
              }
            </Stack>
          </CardContent>
        </Card>

        <Card variant="outlined"
          style={{
            minWidth: '300px',
            minHeight: '200px',
          }}

        >
          <CardContent>
            <Typography component="h2" variant="subtitle2" gutterBottom>
              {'투표 마감'}
            </Typography>
            <Stack
              direction="column"
              sx={{ justifyContent: 'space-between', flexGrow: '1', gap: 1 }}
            >
              <FormControlLabel control={
                <Checkbox
                  checked={end.type === 'none'}
                  onChange={toggleEndType} />
              } label="미설정"
                style={{
                  minWidth: '200px',
                }}
              />
              {
                end.type === 'date' &&
                <TextField
                  fullWidth
                  label="투표 마감 시간"
                  type="datetime-local"
                  InputLabelProps={{ shrink: true }}
                />
              }
            </Stack>
          </CardContent>
        </Card>

        <Card variant="outlined"
          style={{
            minWidth: '300px',
            minHeight: '200px',
          }}

        >
          <CardContent>
            <Typography component="h2" variant="subtitle2" gutterBottom>
              {'투표  결과 공개'}
            </Typography>
            <Stack
              direction="column"
              sx={{ justifyContent: 'space-between', flexGrow: '1', gap: 1 }}
            >
              <FormControl>
                <RadioGroup
                  aria-labelledby="demo-radio-buttons-group-label"
                  defaultValue="female"
                  name="radio-buttons-group"
                >
                  <FormControlLabel value="male" control={<Radio />} label="바로 공개" />
                  <FormControlLabel value="other" control={<Radio />} label="투표 마감일에 공개" />
                </RadioGroup>
              </FormControl>
            </Stack>
          </CardContent>
        </Card>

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