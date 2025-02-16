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
import { VoteJoinType } from "./VoteJoinType";

export const VoteJoinTypeEdit = () => {
  const TAG = 'VoteJoinTypeEdit:';
  const {
    isLoading,
    voteModel,
    vote_update,
  } = useVote();


  const sb = useSnackbar();

  const params = useParams();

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
          {VoteModel.Label.joinType}
        </Typography>
        <Typography component="span" sx={{ color: 'text.secondary' }}>
          {voteModel.getColumnValue('joinType')}
        </Typography>
      </AccordionSummary>
      <AccordionDetails>

        <Stack spacing={2}>
          <VoteJoinType editMode/>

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
              onClick={() => {
                vote_update({
                  visible: voteModel.attrs.visible,
                  joinType: voteModel.attrs.joinType,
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