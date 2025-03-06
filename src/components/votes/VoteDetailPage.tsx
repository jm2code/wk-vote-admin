import { Accordion, AccordionDetails, AccordionSummary, Box, Button, Card, CardContent, Checkbox, Container, Divider, InputBase, Paper, Stack, Typography } from "@mui/material"
import { useQueryParams } from "@/hooks/useQueryParams";
import React from "react";
import { useUser } from "@/hooks/useUser";
import { useSnackbar } from "@/provider/snackbar.provider";
import { useParams, usePathname, useRouter } from "next/navigation";
import Grid from '@mui/material/Grid2';
import { ClLoader } from "../spinner/ClLoader";
import { useVote } from "@/hooks/useVote";
import { VoteContentEdit } from "./forms/VoteContentEdit";
import Link from "next/link";
import { VoteTitleEdit } from "./forms/VoteTitleEdit";
import { LoadingButton } from "@mui/lab";
import ExpandMoreIcon from '@mui/icons-material/ExpandMore';
import { VoteStart } from "./forms/VoteStart";
import { VoteContentView } from "./forms/VoteContentView";
import { VoteStartEdit } from "./forms/VoteStartEdit";
import { VoteTags } from "./forms/VoteTags";
import { VoteTagsEdit } from "./forms/VoteTagsEdit";
import { VoteEndEdit } from "./forms/VoteEndEdit";
import { VoteResultEdit } from "./forms/VoteResultEdit";
import { VoteJoinTypeEdit } from "./forms/VoteJoinTypeEdit";
import { VoteJoinCountEdit } from "./forms/VoteJoinCountEdit";
import { VoteRmButton } from "./forms/VoteRmButton";
import { VoteVisibleEdit } from "./forms/VoteVisibleEdit";
import { VoteCard } from "./list/VoteCard";
import { VoteCardLoader } from "./list/VoteCardLoader";
import { VoteDisplayOrderEdit } from "./forms/VoteDisplayOrderEdit";
import ProjectConfig from "@/project.config";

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

            <VoteDisplayOrderEdit />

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