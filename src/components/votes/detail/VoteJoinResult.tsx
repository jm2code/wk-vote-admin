import { Accordion, AccordionDetails, AccordionSummary, Box, Button, Card, CardContent, Checkbox, Collapse, Container, Divider, FormControlLabel, InputBase, Paper, Stack, Switch, TextField, Typography } from "@mui/material"
import React from "react";
import { useSnackbar } from "@/provider/snackbar.provider";
import { useParams, usePathname, useRouter } from "next/navigation";
import { useVote } from "@/hooks/useVote";
import { LoadingButton } from "@mui/lab";
import ExpandMoreIcon from '@mui/icons-material/ExpandMore';
import { ClLoader } from "@/components/spinner/ClLoader";
import { IVote, VoteModel } from "@/models/vote/VoteModel";
import ApiService from "@/service/api.service";
import { ResultGender } from "./ResultGender";
import { ResultAge } from "./ResultAge";

export const VoteJoinResult = () => {
  const TAG = 'VoteJoinResult:';
  const {
    isLoading,
    voteModel,
    collect,
    vote_update,
    vote_get,
  } = useVote();


  const sb = useSnackbar();

  const params = useParams();
  const [visible, set_visible] = React.useState(voteModel.attrs.visible)
  const [displayOrder, set_displayOrder] = React.useState(voteModel.attrs.displayOrder || 0);

  const onSubmit = async () => {
    const ftag = `${TAG}onSubmit(),`;
    try {
      if (!collect) {
        console.log(ftag, 'no collect');
        return;
      }
      const data: IVote = {
        objectId: voteModel.objectId,
        votedCount: collect.totalVoteCount,
        data: {
          votedCount: {
            opt1: collect.genderData[0].left + collect.genderData[1].left,
            opt2: collect.genderData[0].right + collect.genderData[1].right,
          }
        }
      }
      const res = await vote_update(data);
      if (res) {
        await vote_get(voteModel.objectId);
      }
      // setValue('isLoading', true)
      // const res = await ApiService.inst.reqVoteCmd('vote_displayOrder', {
      //   voteIdx: voteModel.objectId,
      //   displayOrder: displayOrder,
      // })
      // setValue('isLoading', false)
      // if (res.result) {
      //   voteModel.attrs.displayOrder = displayOrder;
      // }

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
          {VoteModel.Label.joinCount}
        </Typography>
        <Typography component="span" sx={{ color: 'text.secondary' }}>
          {voteModel.getColumnValue('votedCount')}
        </Typography>
      </AccordionSummary>
      <AccordionDetails>

        <Stack spacing={2}>

          <div>
            {voteModel.getColumnValue('voteFirstLastAt')}
          </div>

          <ResultGender />
          <ResultAge />

          <Collapse in={collect?.totalVoteCount !== voteModel.attrs.votedCount} timeout={600} collapsedSize={0}>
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
                 집계 다시 하기
              </LoadingButton>
            </Stack>
          </Collapse>

        </Stack>
      </AccordionDetails>
    </Accordion>


  )
}