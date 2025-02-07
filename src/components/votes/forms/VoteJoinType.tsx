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

  const [participationType, setParticipationType] = useState('public');
  const [password, setPassword] = useState("");

  return (
    <Stack spacing={4}>
      <Stack spacing={1}>
        <FormControl>
          <RadioGroup
            row
            defaultValue="public"
            name="joinType"
            value={participationType}
            onChange={(e) => setParticipationType(e.target.value)}
          >
            <FormControlLabel value="public" control={<Radio />} label="전체 공개" />
            <FormControlLabel value="linkOnly" control={<Radio />} label="링크로만 참여 가능" />
          </RadioGroup>
        </FormControl>
        {
          participationType === 'linkOnly' &&
          <FormControlLabel
            control={
              <Checkbox
              // checked={end.type === 'none'}
              // onChange={toggleEndType} 
              />
            }
            label="투표 목록에 노출"
            style={{
              minWidth: '200px',
            }}
          />
        }
      </Stack>

      {/* <FormControl fullWidth sx={{ mb: 3 }}>
        <Select
          value={participationType}
          onChange={(e) => setParticipationType(e.target.value as string)}
          displayEmpty
        >
          <MenuItem value="public">전체 공개</MenuItem>
          <MenuItem value="password">비밀번호 설정</MenuItem>
          <MenuItem value="link">링크로만 참여 가능</MenuItem>
        </Select>

      </FormControl> */}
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