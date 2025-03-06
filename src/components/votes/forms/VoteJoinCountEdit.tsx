import { Accordion, AccordionDetails, AccordionSummary, Box, Button, Card, CardContent, Checkbox, Container, Divider, InputBase, Paper, Stack, Typography } from "@mui/material"
import React from "react";
import { useSnackbar } from "@/provider/snackbar.provider";
import { useParams, usePathname, useRouter } from "next/navigation";
import { useVote } from "@/hooks/useVote";
import { LoadingButton } from "@mui/lab";
import ExpandMoreIcon from '@mui/icons-material/ExpandMore';
import { ClLoader } from "@/components/spinner/ClLoader";
import { VoteStart } from "./VoteStart";
import { VoteModel } from "@/models/vote/VoteModel";
import { VoteJoinCount } from "./VoteJoinCount";
import { LimitAgeEdit } from "./LimitAgeEdit";
import { LimitGenderEdit } from "./LimitGenderEdit";

export const VoteJoinCountEdit = () => {
  const TAG = 'VoteJoinCountEdit:';
  const {
    isLoading,
    voteModel,
    voteValid,
    vote_update,
  } = useVote();
  const sb = useSnackbar();
  const params = useParams();
  const [nextAble, set_nextAble] = React.useState(true);

  if (!voteModel) {
    return <ClLoader />
  }

  // console.log(TAG, { voteModel });

  return (

    <Accordion>
      <AccordionSummary
        expandIcon={<ExpandMoreIcon />}
      >
        <Typography component="span"
          sx={{ width: '33%', flexShrink: 0 }}
        >
          {VoteModel.Label.joinCountLimit}
        </Typography>
        <Typography component="span" sx={{ color: 'text.secondary' }}>
          {voteModel.getColumnValue('joinCountLimit')}
        </Typography>
      </AccordionSummary>
      <AccordionDetails>

        <Stack spacing={2}>
          
          {/* <Divider />
          <LimitGenderEdit />
          <Divider />
          <LimitAgeEdit
            onChanged={() => { }}
          /> */}
          <VoteJoinCount editMode />

          <Stack
            style={{
              display: 'flex',
              flexDirection: 'row',
              width: '100%',
              justifyContent: 'flex-end',
            }}
          >
            <LoadingButton
              loading={isLoading}
              variant="outlined"
              disabled={!voteValid.joinCountLimit}
              onClick={() => {
                vote_update({
                  hasJoinLimit: voteModel.attrs.hasJoinLimit,
                  data: {
                    joinCountLimit: voteModel.attrs.data.joinCountLimit,
                  },
                });
              }}
              style={{ width: '150px' }}
            >
              저장
            </LoadingButton>
          </Stack>
        </Stack>
      </AccordionDetails>
    </Accordion>


  )
}