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
import { VoteModel } from "@/models/vote/VoteModel";
import { useVote } from "@/hooks/useVote";


export const VoteEnd = (
  props: {
    hideTitle?: boolean,
  }
) => {
  const TAG = 'VoteEnd:';
  const {
    voteModel,
    onChanged,
  } = useVote();


  const defaultEnd = Date.now() + 1000 * 60 * 60 * 24 * 10;

  const [end, set_end] = React.useState(new Date(voteModel.attrs.tsVoteEnd | defaultEnd));
  const [hasEndAt, set_hasEndAt] = React.useState(voteModel.attrs.hasEndAt);


  const toggleEnd = () => {
    const ftag = `${TAG}toggleEnd(${voteModel.attrs.hasEndAt}),`;


    if (voteModel.attrs.hasEndAt === 'N') {
      voteModel.attrs.hasEndAt = 'Y';
      // voteModel.attrs.tsVoteEnd ||= (Date.now() + defaultEnd);
      voteModel.attrs.tsVoteEnd ||= defaultEnd;
      const d = new Date(voteModel.attrs.tsVoteEnd);
      console.log(ftag, { d });
      set_end(d);
    } else {
      voteModel.attrs.hasEndAt = 'N';
    }
    set_hasEndAt(voteModel.attrs.hasEndAt);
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
              {VoteModel.Label.voteEnd}
            </Typography>
          </Fade>
        }
        <Stack
          direction="column"
          sx={{ justifyContent: 'space-between', flexGrow: '1', gap: 1 }}
        >
          <FormControlLabel control={
            <Checkbox
              checked={hasEndAt === 'N'}
              onChange={toggleEnd} />
          } label="미설정"
            style={{
              minWidth: '200px',
            }}
          />
          {
            hasEndAt === 'Y' &&
            <TextField
              fullWidth
              label="투표 마감 시간"
              type="datetime-local"
              InputLabelProps={{ shrink: true }}
              value={end.toISOString().substring(0, 16)}
              onChange={(e) => {
                console.log(TAG, 'e.target.value=', e.target.value);
                voteModel.attrs.tsVoteEnd = new Date(e.target.value).getTime();
                set_end(new Date(e.target.value));
              }}

            />
          }
        </Stack>
      </CardContent>
    </Card>
  )
}