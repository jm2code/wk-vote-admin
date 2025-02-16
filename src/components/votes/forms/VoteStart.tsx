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
  Fade,
} from "@mui/material";
import { useStepperVote } from "./useStepperVote";
import { useVote } from "@/hooks/useVote";
import { LoadingButton } from "@mui/lab";
import { VoteModel } from "@/models/vote/VoteModel";


export const VoteStart = (
  props: {
    hideTitle?: boolean,
  }
) => {
  const TAG = 'VoteStart:';
  const {
    voteModel,
    onChanged,
  } = useVote();

  const [start, set_start] = React.useState(new Date(voteModel.attrs.tsVoteStart));
  const [hasStartAt, set_hasStartAt] = React.useState(voteModel.attrs.hasStartAt);
  // console.log(TAG, 'start=', start);
  const toggleStartType = () => {
    if (voteModel.attrs.hasStartAt === 'N') {
      voteModel.attrs.hasStartAt = 'Y';

    } else {
      voteModel.attrs.hasStartAt = 'N';
    }
    set_hasStartAt(voteModel.attrs.hasStartAt);
  }
  return (
    <Card variant="outlined"
      style={{
        minWidth: '300px',
        minHeight: '200px',
      }}
    >
      <CardContent>
        {
          !props.hideTitle &&
          <Fade in>
            <Typography component="h2" variant="subtitle2" gutterBottom>
              {VoteModel.Label.voteStart}
            </Typography>
          </Fade>
        }
        <Stack
          direction="column"
          sx={{ justifyContent: 'space-between', flexGrow: '1', gap: 1 }}
        >
          <FormControlLabel control={
            <Checkbox
              checked={hasStartAt === 'N'}
              onChange={toggleStartType} />
          } label="바로 개시"
            style={{
              minWidth: '200px',
            }}
          />
          {
            hasStartAt === 'Y' &&
            <TextField
              fullWidth
              label="투표 개시 시간"
              type="datetime-local"
              value={start.toISOString().substring(0, 16)}
              InputLabelProps={{ shrink: true }}
              onChange={(e) => {
                console.log(TAG, 'e.target.value=', e.target.value);
                voteModel.attrs.tsVoteStart = new Date(e.target.value).getTime();
                set_start(new Date(e.target.value));
              }}
            />
          }
        </Stack>
      </CardContent>
    </Card>
  )
}