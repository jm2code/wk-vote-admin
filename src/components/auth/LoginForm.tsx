import { useMe } from "@/hooks/useMe";
import { useSnackbar } from "@/provider/snackbar.provider";
import AuthService from "@/service/AuthService";
import UserService from "@/service/UserService";
import { LoadingButton } from "@mui/lab";
import {
  Box,
  Button,
  Paper,
  Stack,
  TextField,
  Typography,
} from "@mui/material";
import { useRouter } from "next/navigation";
import React from "react";

export const LoginForm = () => {
  //////////
  const TAG = "LoginForm";
  //////////
  const [formData, setFormData] = React.useState({ userId: "", passwd: "" });
  const [error, setError] = React.useState({ userId: "", passwd: "" });
  // const [isLoading, set_isLoading] = React.useState(false);
  const [showPw, set_showPw] = React.useState(false);
  const router = useRouter();
  const sb = useSnackbar();
  const { isLoading, sign_in } = useMe();

  const handleSubmit = async (e: any) => {
    const ftag = `handleSubmit(),`;

    // console.log(ftag, 'authCtx=', authCtx);
    e.preventDefault();
    if (!formData.userId) {
      setError({ ...error, userId: "아이디를 입력해 주세요" });
      sb("아이디를 입력해 주세요", "error");
      return;
    }
    if (!formData.passwd) {
      setError({ ...error, passwd: "패스워드를 입력해 주세요" });
      sb("패스워드를 입력해 주세요", "error");
      return;
    }
    const res = await sign_in(formData.userId, formData.passwd);
    // console.log(ftag, 'res=', res);
    // console.log(ftag, 'sessionCtx=', );

    if (res?.error) {
      sb(res?.error.message, "error");
      // props.onSubmit();
      return;
    }
    if (res && AuthService.inst.me) {
      if (AuthService.inst.me.isAdmin) {
        router.replace(`/auth/login/session`);
        // props.onSubmit();
        // console.log(ftag, 'done');
        return;
      }
      sb(`${formData.userId} 아이디는 관리자 계정이 아닙니다.`, "error");
    }
  };

  const onKeyDown = (e) => {
    // console.log(TAG, 'e=', e);

    if (e.key === "Enter") {
      handleSubmit(e);
    }
  };

  return (
    <div
      style={{
        display: "flex",
        justifyContent: "center",
        alignItems: "center",
        height: "100vh",
        width: "100%",
        maxWidth: "100vw",
        overflow: "auto",        
      }}
    >
      <Paper
        style={{
          width: "100%",
          maxWidth: "500px",
          margin: "0 auto",
          padding: '1rem',
        }}
        elevation={0}
      >
        <Stack spacing={2}>
          <img
            src={`/images/logo/voti-logo.png`}
            alt="voti Logo"
            style={{ width: "40%", margin: "30px auto" }}
          />

          <Box>
            <Typography variant="subtitle2" gutterBottom align="left">
              아이디 - test
            </Typography>
            <TextField
              variant="outlined"
              placeholder="아이디를 입력해주세요."
              fullWidth
              sx={{
                "& .MuiOutlinedInput-root": {
                  height: "49px",
                  borderRadius: 3,
                },
                "& .MuiInputBase-input": {
                  padding: "12px",
                  fontSize: "0.9rem",
                },
              }}
              onChange={(e) => {
                setFormData({ ...formData, userId: e.target.value });
                setError({ ...error, userId: "" });
              }}
            />
          </Box>

          <Box>
            <Typography variant="subtitle2" gutterBottom align="left">
              비밀번호
            </Typography>
            <TextField
              variant="outlined"
              placeholder="••••••••••"
              type="password"
              fullWidth
              sx={{
                "& .MuiOutlinedInput-root": {
                  height: "49px",
                  borderRadius: 3,
                },
                "& .MuiInputBase-input": {
                  padding: "12px",
                },
              }}
              onChange={(e) => {
                setFormData({ ...formData, passwd: e.target.value });
                setError({ ...error, passwd: "" });
              }}
              onKeyDown={(e) => onKeyDown(e)}
            />
          </Box>

          <LoadingButton
            variant="contained"
            fullWidth
            style={{
              borderRadius: 12,
              paddingTop: 12,
              paddingBottom: 12,
              height: "auto",
            }}
            loading={isLoading}
            onClick={(e) => {
              // console.log(TAG, 'e=', e);
              handleSubmit(e);
            }}
          >
            로그인
          </LoadingButton>
        </Stack>
      </Paper>
    </div>
  );
};
