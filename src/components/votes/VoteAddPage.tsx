import { Alert, Checkbox, Container, Dialog, Stack } from "@mui/material"
import React from "react";
import { useUser } from "@/hooks/useUser";
import { UserModel } from "@/models/users/UserModel";
import { LoadingButton } from "@mui/lab";
import { useSnackbar } from "@/provider/snackbar.provider";
import { useParams, useRouter } from "next/navigation";


export const VoteAddPage = () => {
  const TAG = 'VoteAddPage:';


  const sb = useSnackbar();
  const router = useRouter();




  const handleAdd = async () => {
    const ftag = `${TAG} handleAdd(),`;


  }

  return (
    <Container maxWidth="sm">
      <Stack spacing={2}>
      <Alert severity="error">
        관리자의 투표 추가 기능 관련 퍼블 작업이 필요합니다.
      </Alert>
      </Stack>
    </Container>
  )
}