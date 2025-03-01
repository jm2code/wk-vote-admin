import { Accordion, AccordionDetails, AccordionSummary, Box, Button, Card, CardContent, CardHeader, Checkbox, Container, Divider, InputBase, Paper, Stack, Typography } from "@mui/material"
import React from "react";
import { useSnackbar } from "@/provider/snackbar.provider";
import { useParams, usePathname, useRouter } from "next/navigation";
import Grid from '@mui/material/Grid2';
import { ClLoader } from "../spinner/ClLoader";
import { useAccuse } from "@/hooks/useAccuse";
import { VoteCardLoader } from "../votes/list/VoteCardLoader";
import { CommentLoader } from "../votes/comment/CommentLoader";
import { UserLink } from "../users/UserLink";
import { AccusedTarget } from "./AccusedTarget";
import { AccusedReason } from "./AccusedReason";
import { AccuseReporter } from "./AccuseReporter";
import { AccusedStatus } from "./AccusedStatus";


export const AccuseDetailPage = () => {
  const TAG = 'AccuseDetailPage:';
  const {
    accuseModel,
  } = useAccuse();


  const sb = useSnackbar();
  const router = useRouter();
  const pathname = usePathname();

  const params = useParams();

  if (!accuseModel) {
    return <ClLoader />
  }

  // console.log(TAG, { voteModel });

  return (
    <Container maxWidth="md">

      <Grid
        container
        spacing={2}
        columns={12}
        sx={{ mb: (theme) => theme.spacing(2) }}
        className="mt-5"
      >

        <Grid size={{ xs: 12, md: 12, lg: 6 }}>
          <Stack spacing={2}>
            <AccusedTarget />
          </Stack>
        </Grid>

        <Grid size={{ xs: 12, md: 12, lg: 6 }}>

          <Stack spacing={2}>
            <AccusedReason />
            <AccuseReporter />
            <AccusedStatus />
          </Stack>

        </Grid>

        <Grid size={{ xs: 12, md: 12, lg: 6 }}>
        </Grid>

      </Grid>

    </Container>
  )
}