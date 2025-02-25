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
    <Container maxWidth="sm">

      <Stack spacing={2}>
        <VoteTitleEdit />
        <Link href={`${pathname}/content`}>
          <VoteContentView />
        </Link>
        <Stack>
          <VoteTagsEdit />
          <VoteStartEdit />
          <VoteEndEdit />
          <VoteResultEdit />
          <VoteJoinTypeEdit />
          <VoteJoinCountEdit />
          <VoteVisibleEdit />
        </Stack>

        <Stack
          style={{
            display: 'flex',
            flexDirection: 'row',
            width: '100%',
            justifyContent: 'flex-end',
          }}
        >
          <VoteRmButton />
          {/* <LoadingButton
            variant="outlined"
            color="warning"
            onClick={() => {
            }}
            style={{ width: '150px' }}
          >
            투표 삭제
          </LoadingButton> */}
        </Stack>
      </Stack>

    </Container>
  )
}