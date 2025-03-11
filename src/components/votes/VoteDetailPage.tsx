import { Accordion, AccordionDetails, AccordionSummary, Alert, Box, Button, Card, CardContent, Checkbox, Container, Divider, InputBase, Paper, Slide, Stack, Typography } from "@mui/material"
import React from "react";
import { useSnackbar } from "@/provider/snackbar.provider";
import { useParams, usePathname, useRouter } from "next/navigation";
import Grid from '@mui/material/Grid2';
import { ClLoader } from "../spinner/ClLoader";
import { useVote } from "@/hooks/useVote";
import Link from "next/link";
import { VoteTitleEdit } from "./forms/VoteTitleEdit";
import { VoteStartEdit } from "./forms/VoteStartEdit";
import { VoteTagsEdit } from "./forms/VoteTagsEdit";
import { VoteEndEdit } from "./forms/VoteEndEdit";
import { VoteResultEdit } from "./forms/VoteResultEdit";
import { VoteJoinTypeEdit } from "./forms/VoteJoinTypeEdit";
import { VoteJoinCountEdit } from "./forms/VoteJoinCountEdit";
import { VoteRmButton } from "./forms/VoteRmButton";
import { VoteVisibleEdit } from "./forms/VoteVisibleEdit";
import { VoteCard } from "./list/VoteCard";
import { VoteDisplayOrderEdit } from "./forms/VoteDisplayOrderEdit";
import ProjectConfig from "@/project.config";
import { VoteJoinResult } from "./detail/VoteJoinResult";

export const VoteDetailPage = () => {
  const TAG = 'VoteDetailPage:';
  const {
    isLoading,
    voteModel,
    vote_get,
    reset,
  } = useVote();


  const sb = useSnackbar();
  const router = useRouter();
  const pathname = usePathname();

  const params = useParams();
  const voteIdx = Array.isArray(params.voteIdx) ? params.voteIdx[0] : params.voteIdx;


  if (!voteModel) {
    return <ClLoader />
  }

  // console.log(TAG, { voteModel });

  return (
    <Container maxWidth="lg">

      <Slide direction="down" in={voteModel.attrs.state === 'closed'} timeout={1000} mountOnEnter unmountOnExit>
        <Alert severity="warning">
          투표가 {voteModel.getColumnValue('closedAt')}에 마감되었습니다.
        </Alert>
      </Slide>

      <Grid
        container
        spacing={2}
        columns={12}
        sx={{ mb: (theme) => theme.spacing(2) }}
        className="mt-5"
      >
        <Grid size={{ xs: 12, md: 12, lg: 6 }}>
          <Stack spacing={2}>
            <Card variant='outlined'>
              <CardContent>
                <VoteTitleEdit />
                <Stack>
                  <VoteTagsEdit />
                  <VoteStartEdit />
                  <VoteEndEdit />
                  <VoteResultEdit />
                  <VoteJoinTypeEdit />
                  <VoteJoinCountEdit />
                  <VoteVisibleEdit />
                </Stack>
              </CardContent>
            </Card>
          </Stack>
        </Grid>

        <Grid size={{ xs: 12, md: 12, lg: 6 }}>

          <Stack spacing={2}>
            <Card variant='outlined'>
              <CardContent>
                {/* <Typography gutterBottom variant="h5" component="div">
                  투표 내용
                </Typography> */}
                <Link href={`${pathname}/content`}
                  style={{
                    width: '500px',
                    minWidth: '400px'
                  }}
                >
                  <VoteCard voteModel={voteModel} />
                  {/* <VoteContentView /> */}
                </Link>
              </CardContent>
            </Card>

            <Stack>
              <VoteDisplayOrderEdit />
              <VoteJoinResult />
            </Stack>

          </Stack>

        </Grid>

        <Grid size={{ xs: 12, md: 12, lg: 6 }}>
        </Grid>

      </Grid>



      <Stack
        spacing={2}
        style={{
          display: 'flex',
          flexDirection: 'row',
          width: '100%',
          justifyContent: 'flex-end',
        }}
      >
        <Stack spacing={2} direction="row">
          <Link href={`${ProjectConfig.server_config.clientUrl}/client/votes/${voteModel.objectId}`}>
            <Button
              variant="outlined"
              color="primary"
            >
              사용자 화면 보기
            </Button>
          </Link>
          <VoteRmButton />
        </Stack>
      </Stack>

    </Container>
  )
}