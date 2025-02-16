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
import { VoteModel } from "@/models/vote/VoteModel";


export const VoteResult = (
  props: {
    hideTitle?: boolean,
  }
) => {
  const TAG = 'VoteResult:';

  const {
    voteModel,
    onChanged,
  } = useVote();

  const [resultOpen, set_resultOpen] = React.useState(voteModel.attrs.resultOpen);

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
              {VoteModel.Label.resultOpen}
            </Typography>
          </Fade>
        }
        <Stack
          direction="column"
          sx={{ justifyContent: 'space-between', flexGrow: '1', gap: 1 }}
        >
          <FormControl>
            <RadioGroup
              // defaultValue="start"
              value={resultOpen}
              name="resultOpenAt"
              onChange={(e) => {
                voteModel.attrs.resultOpen = e.target.value;
                set_resultOpen(voteModel.attrs.resultOpen);
              }}
            >
              <FormControlLabel value="directAt" control={<Radio />} label="바로 공개" />
              <FormControlLabel value="endAt" control={<Radio />} label="투표 마감일에 공개" />
            </RadioGroup>
          </FormControl>
        </Stack>
      </CardContent>
    </Card>
  )
}