import { Checkbox, Container, Dialog, Stack } from "@mui/material"
import React from "react";
import { useUser } from "@/hooks/useUser";
import { UserModel } from "@/models/users/UserModel";
import { LoadingButton } from "@mui/lab";
import { useSnackbar } from "@/provider/snackbar.provider";
import { useParams, useRouter } from "next/navigation";


export const AdminAddPage = () => {
  const TAG = 'AdminAddPage:';
  const {
    isLoading,
    userModel,
    reset,
    setValue,
    user_create,
  } = useUser();

  const sb = useSnackbar();
  const router = useRouter();




  React.useEffect(() => {
    // console.log(TAG, 'fetchState=', fetchState);
    reset();
    setValue('userModel', new UserModel())
  }, []);

  const validErr = () => {
    if (!userModel.attrs.userId) {
      return '이메일을 입력해 주세요';
    }
    if (!userModel.attrs.passwd) {
      return '비밀번호를 입력해 주세요';
    }
    if (!userModel.attrs.name) {
      return '관리자 이름을 입력해 주세요';
    }
    if (!userModel.attrs.phoneNumber) {
      return '휴대폰 번호를 입력해 주세요';
    }
  }


  const handleAdd = async () => {
    const ftag = `${TAG} handleAdd(),`;
    console.log(ftag, 'userModel=', userModel);
    const ve = validErr();
    if (ve) {
      sb(ve, 'info');
      return;
    }
    if (isLoading) {
      return;
    }
    userModel.attrs.userLevel = UserModel.UserLevel.admin;
    userModel.attrs.userClass = UserModel.UserClass.admin;
    const m = await user_create(userModel.attrs);
    if (m) {
      router.back();
      sb(`관리자가 추가되었습니다.`, 'success');
    }

  }

  return (
    <Container maxWidth="sm">
      <Stack spacing={2}>
        {/* <AdminEditForm /> */}

        <Stack direction={'row'} spacing={2}
          style={{
            width: '100%',
            justifyContent: 'flex-end'
          }}
        >
          <LoadingButton variant="contained" color="primary"
            loading={isLoading}
            style={{
              width: '150px',
            }}
            onClick={handleAdd}
          >
            관리자 추가
          </LoadingButton>
        </Stack>
      </Stack>
    </Container>
  )
}