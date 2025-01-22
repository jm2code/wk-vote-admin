
"use client";


import React, { Suspense } from "react";
import { Card, Divider, Stack, TextField, Typography } from "@mui/material";
import { useUser } from "@/hooks/useUser";
import { ClLoader } from "../spinner/ClLoader";
import UserService from "@/service/UserService";
import { UserModel } from "@/models/users/UserModel";
import { useMe } from "@/hooks/useMe";
import { LoadingButton } from "@mui/lab";
import { useSnackbar } from "@/provider/snackbar.provider";



export const AdminProfile = () => {
    const TAG = 'AdminProfile:';
    const {
        userModel,
        onChanged,
        isLoading,
        user_update,
    } = useUser();
    const {
        me,
    } = useMe();
    const sb = useSnackbar();

    if (!userModel) {
        return <ClLoader />
    }

    const validErr = () => {
        if (!userModel.attrs.userId) {
            return '이메일을 입력해 주세요';
        }
        if (!userModel.attrs.name) {
            return '관리자 이름을 입력해 주세요';
        }
        if (!userModel.attrs.phoneNumber) {
            return '휴대폰 번호를 입력해 주세요';
        }
    }

    const handleSubmit = async () => {
        const ftag = `${TAG} handleSubmit(),`;
        console.log(ftag, 'userModel=', userModel);
        const ve = validErr();
        if (ve) {
            sb(ve, 'info');
            return;
        }
        if (isLoading) {
            return;
        }
        const m = await user_update({
            objectId: userModel.objectId,
            name: userModel.attrs.name,
            phoneNumber: userModel.attrs.phoneNumber,
        });
        if (m) {
            sb(`저장 되었습니다.`, 'success');
        }

    }

    return (
        <div>
            <Card elevation={0} className="p-4">
                <Stack spacing={2}>
                    <Typography
                        style={{
                            opacity: 0.6,
                            marginBottom: '1rem',
                        }}
                    >
                        {userModel?.getColumnValue('createdTs')}에 계정이 생성되었습니다.
                    </Typography>
                    <TextField id="name"
                        label={'관리자 이름'}
                        variant="outlined"
                        value={userModel?.getColumnValue('name') || ''}
                        className="w-full"
                        onChange={(event: React.ChangeEvent<HTMLInputElement>) => {
                            onChanged('name', event.target.value);
                        }}
                    />
                    <TextField id="phoneNumber"
                        label={'휴대폰 번호'}
                        variant="outlined"
                        value={userModel.attrs.phoneNumber || ''}
                        className="w-full"
                        onChange={(event: React.ChangeEvent<HTMLInputElement>) => {
                            onChanged('phoneNumber', event.target.value);
                        }}
                    />
                    <Divider />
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
                            onClick={handleSubmit}
                        >
                            저장
                        </LoadingButton>
                    </Stack>
                </Stack>
            </Card>
        </div>
    )
}