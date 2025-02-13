import { Accordion, AccordionDetails, AccordionSummary, Box, Card, Checkbox, Container, Stack, Typography } from "@mui/material"
import { useQueryParams } from "@/hooks/useQueryParams";
import React from "react";
import { useUser } from "@/hooks/useUser";
import { useSnackbar } from "@/provider/snackbar.provider";
import { useParams, useRouter } from "next/navigation";
import Grid from '@mui/material/Grid2';
import { UserAccount } from "./UserAccount";
import { ClLoader } from "../spinner/ClLoader";
import { UserProfile } from "./UserProfile";


export const UserDetailPage = () => {
  const TAG = 'UserDetailPage:';
  const {
    isLoading,
    userModel,
    reset,
    setValue,
    user_get,
    user_update,
    user_delete,
  } = useUser();

  const sb = useSnackbar();
  const router = useRouter();

  const params = useParams();
  const userIdx = Array.isArray(params.userIdx) ? params.userIdx[0] : params.userIdx;



  React.useEffect(() => {
    // console.log(TAG, 'fetchState=', fetchState);
    reset();
    user_get(userIdx);
  }, []);

  if (!userModel) {
    return <ClLoader />
  }

  return (
    <Container maxWidth="md">

      <UserAccount />

      <Grid
        container
        spacing={2}
        columns={12}
        sx={{ mb: (theme) => theme.spacing(2) }}
        className="mt-5"
      >

        <Grid size={{ xs: 12, md: 12, lg: 6 }}>
          <Stack spacing={2}>
            <UserProfile />
            {/* <Card variant="outlined" className="w-full">
              <Box sx={{ p: 2 }}>
                <Stack
                  direction="row"
                  sx={{ justifyContent: 'space-between', alignItems: 'center' }}
                >
                  <Typography gutterBottom variant="h5" component="div">
                    비밀번호 변경
                  </Typography>
                </Stack>
              </Box>
              <PassWdChanger />
            </Card> */}

          </Stack>
        </Grid>
        {/* <Grid size={{ xs: 12, md: 12, lg: 6 }}>
          <Stack spacing={2}>
            <SiteAssign></SiteAssign>
          </Stack>
        </Grid> */}

        <Grid size={{ xs: 12, md: 12, lg: 6 }}>
        </Grid>

        <Grid size={{ xs: 12, md: 12, lg: 6 }}>
        </Grid>

      </Grid>
    </Container>
  )
}