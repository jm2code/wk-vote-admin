import { Accordion, AccordionDetails, AccordionSummary, Box, Button, Card, CardContent, Checkbox, Container, Divider, FormControlLabel, InputBase, Paper, Stack, Switch, TextField, Typography } from "@mui/material"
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
import VoteService from "@/service/VoteService";
import ApiService from "@/service/api.service";

export const VoteDisplayOrderEdit = () => {
  const TAG = 'VoteDisplayOrderEdit:';
  const {
    isLoading,
    voteModel,
    vote_update,
    setValue,
  } = useVote();


  const sb = useSnackbar();

  const params = useParams();
  const [visible, set_visible] = React.useState(voteModel.attrs.visible)
  const [displayOrder, set_displayOrder] = React.useState(voteModel.attrs.displayOrder || 0);

  const onSubmit = async () => {
    const ftag = `${TAG}onSubmit(),`;
    try {
      setValue('isLoading', true)
      const res = await ApiService.inst.reqVoteCmd('vote_displayOrder', {
        voteIdx: voteModel.objectId,
        displayOrder: displayOrder,
      })
      setValue('isLoading', false)
      if (res.result) {
        voteModel.attrs.displayOrder = displayOrder;
      }

    } catch (err) {
      console.log(ftag, { err });
    }
  }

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
          {VoteModel.Label.displayOrder}
        </Typography>
        <Typography component="span" sx={{ color: 'text.secondary' }}>
          {voteModel.attrs.displayOrder > 0 ? voteModel.attrs.displayOrder : '미지정'}
        </Typography>
      </AccordionSummary>
      <AccordionDetails>

        <Stack spacing={2}>
          <TextField
            value={displayOrder}
            onChange={(e: any) => {
              set_displayOrder(Number(e.target.value) || 0)
            }}
            type="number"
            helperText="숫자가 높을수록 먼저 표시됩니다."
            // label="미지정" 
            variant="outlined" />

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
              onClick={onSubmit}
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