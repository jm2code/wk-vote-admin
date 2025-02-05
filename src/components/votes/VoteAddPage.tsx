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


export const VoteAddPage = () => {

  const {
    activeStep,
    handleNext,
    handleBack,
    handleReset,
  } = useStepperVote();


  return (
    <Container>
      <Stepper activeStep={activeStep} orientation="vertical">
        {VoteAddSteps.steps.map((step, index) => (
          <Step key={step.label}>
            <StepLabel
            // optional={
            //   index === steps.length - 1 ? (
            //     <Typography variant="caption">Last step</Typography>
            //   ) : null
            // }
            >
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
              {/* <Typography>{step.description}</Typography> */}
              {/* <Box sx={{ mb: 2 }}>
                <Button
                  variant="contained"
                  onClick={handleNext}
                  sx={{ mt: 1, mr: 1 }}
                >
                  {index === steps.length - 1 ? 'Finish' : 'Continue'}
                </Button>
                <Button
                  disabled={index === 0}
                  onClick={handleBack}
                  sx={{ mt: 1, mr: 1 }}
                >
                  Back
                </Button>
              </Box> */}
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
