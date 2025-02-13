"use client";

import * as React from 'react';
import Box from '@mui/material/Box';
import Stepper from '@mui/material/Stepper';
import Step from '@mui/material/Step';
import StepLabel from '@mui/material/StepLabel';
import StepContent from '@mui/material/StepContent';
import Button from '@mui/material/Button';
import Paper from '@mui/material/Paper';
import Typography from '@mui/material/Typography';
import { VoteTitle } from './forms/VoteTitle';
import { useStepperVote } from './forms/useStepperVote';
import { Container, Stack } from '@mui/material';
import { VoteContent } from './forms/VoteContent';
import { VoteTags } from './forms/VoteTags';
import { VoteAddSteps } from './forms/VoteAddSteps';
import { useVote } from '@/hooks/useVote';
import { VoteModel } from '@/models/vote/VoteModel';
import { ClLoader } from '../spinner/ClLoader';


export const VoteAddPage = () => {

  const {
    activeStep,
    handleNext,
    handleBack,
    handleReset,
  } = useStepperVote();

  const {
    reset,
    voteModel,
    setValue,
  } = useVote();

  React.useEffect(() => {
    reset();
    const m = new VoteModel();
    m.attrs.contentType = VoteModel.ContentType.photo;
    setValue('voteModel', m);
    return () => {
      reset();
    }
  }, []);

  if (!voteModel) {
    return <ClLoader />
  }

  return (
    <Container>
      <Stepper activeStep={activeStep} orientation="vertical">
        {VoteAddSteps.steps.map((step, index) => (
          <Step key={step.label}>
            <StepLabel>
              {step.label}
            </StepLabel>


            <StepContent>
              <Stack spacing={2}>
                <Typography variant="caption"
                >
                  {step.description}
                </Typography>
                {
                  step.content && <step.content />
                }
              </Stack>
            </StepContent>
          </Step>
        ))}
      </Stepper>
      {activeStep === VoteAddSteps.steps.length && (
        <Paper square elevation={0} sx={{ p: 3 }}>
          <Typography>All steps completed - you&apos;re finished</Typography>
          <Button onClick={handleReset} sx={{ mt: 1, mr: 1 }}>
            Reset
          </Button>
        </Paper>
      )}
    </Container>
  );
};
