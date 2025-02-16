"use client";

import { useState } from "react";
import {
  TextField,
  Box,
  Button,
  Stack,
  RadioGroup,
  FormControlLabel,
  Radio,
  Checkbox,
  Fade,
} from "@mui/material";
import {
  FormControl,
  Select,
  MenuItem,
} from "@mui/material";

import { useStepperVote } from "./useStepperVote";
import { useVote } from "@/hooks/useVote";
import { VoteModel } from "@/models/vote/VoteModel";


export const VoteJoinType = (
  props: {
    editMode?: boolean,
  }
) => {
  const {
    activeStep,
    handleNext,
    handleBack,
    handleReset,
  } = useStepperVote();

  const {
    voteModel,
    onChanged,
  } = useVote();

  const [joinType, set_joinType] = useState(voteModel.attrs.joinType);
  const [visible, set_visible] = useState(voteModel.attrs.joinType);

  return (
    <Stack spacing={4}>
      <Stack spacing={1}>
        <FormControl>
          <RadioGroup
            row
            defaultValue="public"
            name="joinType"
            value={joinType}
            onChange={(e) => {
              voteModel.attrs.joinType = e.target.value;
              if (voteModel.attrs.joinType === 'linkOnly') {
                voteModel.attrs.visible = 'N';
              } else {
                voteModel.attrs.visible = 'Y';
              }
              set_visible(voteModel.attrs.visible);
              set_joinType(voteModel.attrs.joinType);
            }}
          >
            <FormControlLabel value="public" control={<Radio />} label={VoteModel.JoinTypeName.public} />
            <FormControlLabel value="linkOnly" control={<Radio />} label={VoteModel.JoinTypeName.linkOnly} />
          </RadioGroup>
        </FormControl>
        {
          joinType === 'linkOnly' &&
          <FormControlLabel
            control={
              <Checkbox
                checked={visible === 'Y'}
                onChange={(e) => {
                  voteModel.attrs.visible = e.target.checked ? 'Y' : 'N';
                  set_visible(voteModel.attrs.visible);
                }}
              />
            }
            label="투표 목록에 노출"
            style={{
              minWidth: '200px',
            }}
          />
        }
      </Stack>

      {
        !props.editMode &&
        <Fade in>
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
        </Fade>
      }
    </Stack>
  )
}