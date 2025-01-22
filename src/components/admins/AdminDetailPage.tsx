import { Accordion, AccordionDetails, AccordionSummary, Checkbox, Container, Dialog, Divider, Stack, Typography } from "@mui/material"
import { useQueryParams } from "@/hooks/useQueryParams";
import React from "react";
import { useUser } from "@/hooks/useUser";
import { useSnackbar } from "@/provider/snackbar.provider";
import { useParams, useRouter } from "next/navigation";
import ExpandMoreIcon from '@mui/icons-material/ExpandMore';
import { AdminProfile } from "./AdminProfile";


export const AdminDetailPage = () => {
  const TAG = 'AdminDetailPage:';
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



  return (
    <Container maxWidth="sm">
      <Stack spacing={0}>

        <Accordion defaultExpanded>
          <AccordionSummary
            expandIcon={<ExpandMoreIcon />}
            aria-controls="panel1-content"
            id="panel1-header"
          >
            <Typography component="span">
              계정 정보
            </Typography>
          </AccordionSummary>
          <AccordionDetails>
            <AdminProfile />
          </AccordionDetails>
        </Accordion>

        <Accordion>
          <AccordionSummary
            expandIcon={<ExpandMoreIcon />}
            aria-controls="panel1-content"
            id="panel1-header"
          >
            <Typography component="span">
              비밀번호 변경
            </Typography>
          </AccordionSummary>
          <AccordionDetails>
            {/* <PassWdChanger /> */}
          </AccordionDetails>
        </Accordion>

      </Stack>
    </Container>
  )
}