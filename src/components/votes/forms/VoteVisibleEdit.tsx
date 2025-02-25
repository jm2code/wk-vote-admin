import { Accordion, AccordionDetails, AccordionSummary, Box, Button, Card, CardContent, Checkbox, Container, Divider, FormControlLabel, InputBase, Paper, Stack, Switch, Typography } from "@mui/material"
import React from "react";
import { useSnackbar } from "@/provider/snackbar.provider";
import { useParams, usePathname, useRouter } from "next/navigation";
import { useVote } from "@/hooks/useVote";
import { LoadingButton } from "@mui/lab";
import ExpandMoreIcon from '@mui/icons-material/ExpandMore';
import { ClLoader } from "@/components/spinner/ClLoader";
import { VoteStart } from "./VoteStart";
import { VoteModel } from "@/models/vote/VoteModel";
import { VoteResult } from "./VoteResult";

export const VoteVisibleEdit = () => {
  const TAG = 'VoteVisibleEdit:';
  const {
    isLoading,
    voteModel,
    vote_update,
  } = useVote();


  const sb = useSnackbar();

  const params = useParams();
  const [visible, set_visible] = React.useState(voteModel.attrs.visible)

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
          {VoteModel.Label.visible}
        </Typography>
        <Typography component="span" sx={{ color: 'text.secondary' }}>
          {voteModel.getColumnValue('visible')}
        </Typography>
      </AccordionSummary>
      <AccordionDetails>

        <Stack spacing={2}>
          <FormControlLabel
            control={<Switch checked={visible === 'Y'} />}
            label={visible === 'Y' ? '투표 목록에 표시함' : '투표 목록에 표시하지 않음'}
            onChange={(e: any) => {
              console.log(TAG, 'target=', e);
              set_visible(e.target.checked ? 'Y' : 'N')
            }}
          />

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
                  visible: visible,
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