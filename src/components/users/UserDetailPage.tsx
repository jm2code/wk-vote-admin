import { Accordion, AccordionDetails, AccordionSummary, Alert, Box, Button, Card, Checkbox, Container, Slide, Stack, Typography } from "@mui/material"
import { useQueryParams } from "@/hooks/useQueryParams";
import React from "react";
import { useUser } from "@/hooks/useUser";
import { useSnackbar } from "@/provider/snackbar.provider";
import { useParams, useRouter } from "next/navigation";
import Grid from '@mui/material/Grid2';
import { UserAccount } from "./UserAccount";
import { ClLoader } from "../spinner/ClLoader";
import { UserProfile } from "./UserProfile";
import Link from "next/link";
import MenuConfig from "@/config/MenuConfig";


export const UserDetailPage = () => {
  const TAG = 'UserDetailPage:';
  const {
    isLoading,
    userModel,
  } = useUser();

  // const sb = useSnackbar();
  // const router = useRouter();

  // const params = useParams();
  // const userIdx = Array.isArray(params.userIdx) ? params.userIdx[0] : params.userIdx;



  // React.useEffect(() => {
  //   // console.log(TAG, 'fetchState=', fetchState);
  //   reset();
  //   user_get(userIdx);
  // }, []);

  if (!userModel) {
    return <ClLoader />
  }

  // console.log(TAG, { userModel }, userModel.voteCreate);

  return (
    <Container maxWidth="md">

      <Stack spacing={1}>
        <Slide direction="down" in={userModel.attrs.state === 'stop'}
          timeout={1000}
          mountOnEnter unmountOnExit>
          <Alert severity="error">
            사용 중지된 계정입니다.
          </Alert>
        </Slide>


        <UserAccount />
      </Stack>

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

        <Grid size={{ xs: 12, md: 12, lg: 6 }}>
          <Card variant="outlined" className="w-full p-4">
            {
              userModel?.voteCreate?.count > 0 ?
                <Link href={`${MenuConfig.Cfg.votes.path}?creatorIdx=${userModel.attrs.objectId}`}>
                  <Button
                  >
                    {`등록한 투표 ${userModel?.voteCreate?.count}건 중에 ${userModel.voteCreate?.visible?.length}건이 공개되었습니다.`}
                  </Button>
                </Link>
                :
                <div
                  style={{
                    opacity: 0.5,
                  }}
                >
                  등록한 투표가 없습니다.
                </div>
            }
          </Card>

        </Grid>

        <Grid size={{ xs: 12, md: 12, lg: 6 }}>
        </Grid>

      </Grid>
    </Container>
  )
}