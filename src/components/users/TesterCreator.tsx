import { UnderDevelop } from "../layout/UnderDevelop"
import Stack from '@mui/material/Stack';
import Typography from '@mui/material/Typography';
import { Alert, Card, Container, Divider, Paper, Skeleton, TextField } from '@mui/material';
import { useUser } from '@/hooks/useUser';
import { useSnackbar } from '@/provider/snackbar.provider';
import { UserModel } from '@/models/users/UserModel';
import { LoadingButton } from '@mui/lab';
import Radio from '@mui/material/Radio';
import RadioGroup from '@mui/material/RadioGroup';
import FormControlLabel from '@mui/material/FormControlLabel';
import React from "react";
import { ClLoader } from "../spinner/ClLoader";
import AuthService from "@/service/AuthService";
import { useRouter } from "next/navigation";
import ApiService from "@/service/api.service";


export const TesterCreator = () => {
    //////////
    const TAG = 'UserProfile';
    //////////

    const {
        userModel,
        isLoading,
        changed,
        isChanged,
        setValue,
        onChanged,
        reset,
    } = useUser();
    const sb = useSnackbar();
    const [phoneValid, set_phoneValid] = React.useState(false)
    const router = useRouter();

    const validErr = () => {
        if (!isChanged) {
            return `변경사항이 없습니다.`;
        }
    }

    React.useEffect(() => {
        setValue('userModel', new UserModel());
        return () => {
            reset();
        }
    }, []);

    const onClickSubmit = async () => {
        const ftag = `onClickSubmit(),`;
        try {
            const ve = validErr();
            if (ve) {
                sb(ve, 'error');
                return;
            }
            userModel.attrs.authType = 'phone';
            userModel.attrs.userId = 'phone_' + userModel.attrs.phoneNumber;
            userModel.attrs.isTester = true;
            userModel.attrs.userLevel = UserModel.UserLevel.client;
            userModel.attrs.data = {
                phone: {
                    phone: userModel.attrs.phoneNumber,
                }
            }
            const res = await ApiService.inst.reqAuthCmd('client_signup', userModel.attrs);
            // const res = await AuthService.inst.sign_up(userModel.attrs);
            if (res.error) {
                sb(res.error, 'error');
                return;
            }
            if (res.result) {
                sb('등록되었습니다.', 'success');
                router.back();
            }
            //   await user.update(changed);
            // setValue('isChanged', false);
            // setValue('changed', {});
            // sb('저장되었습니다.', 'success');
        } catch (err) {
            console.log(ftag, 'err=', err);
        }
    }

    const onChangePhone = (event: React.ChangeEvent<HTMLInputElement>) => {
        const phone = event.target.value;
        onChanged('phoneNumber', phone);
        if (!phone.startsWith('013')) {
            set_phoneValid(false);
            return;
        }
        if (phone.length !== 11) {
            set_phoneValid(false);
            return;
        }
        set_phoneValid(true);
        userModel.attrs.birthYear = Number(phone.slice(3, 7));
        userModel.attrs.gender = phone.slice(7, 8) === '1' ? 'M' : 'F';
        userModel.attrs.nickname = `tp${userModel.attrs.birthYear}${userModel.attrs.gender}${phone.slice(8)}`;
    }

    if (!userModel) {
        return <ClLoader />
    }

    return (
        <Container maxWidth="sm">
            <Card variant="outlined" className="w-full p-4">
                <Stack spacing={4}>
                    <Stack
                        direction="row"
                        sx={{ justifyContent: 'space-between', alignItems: 'center' }}
                    >
                        <Typography gutterBottom variant="h5" component="div">
                            Tester 정보 입력
                        </Typography>
                    </Stack>
                    <Stack spacing={2}>
                        <Stack spacing={2}>
                            <TextField id="phoneNumber"
                                label={UserModel.Label.phoneNumber}
                                placeholder="01312341234"
                                variant="outlined"
                                value={userModel?.attrs.phoneNumber || ''}
                                className="w-full"
                                onChange={onChangePhone}
                                helperText={phoneValid ? '' : '013으로 시작하는 전화번호를 입력해 주세요'}
                            />
                            <Stack spacing={2}>
                                <TextField id="birthYear"
                                    label={UserModel.Label.birthYear}
                                    variant="outlined"
                                    value={userModel?.getColumnValue('birthYear')}
                                    className="w-full"
                                    onChange={(event: React.ChangeEvent<HTMLInputElement>) => {
                                        onChanged('birthYear', Number(event.target.value));
                                        userModel.attrs.nickname = `tp${userModel.attrs.birthYear}${userModel.attrs.gender}${userModel.attrs.phoneNumber.slice(8)}`;
                                    }}
                                />
                                <RadioGroup
                                    row
                                    value={userModel.attrs.gender}
                                    onChange={(e) => {
                                        onChanged('gender', e.target.value);
                                        userModel.attrs.nickname = `tp${userModel.attrs.birthYear}${userModel.attrs.gender}${userModel.attrs.phoneNumber.slice(8)}`;
                                    }}
                                >
                                    <FormControlLabel value="F" control={<Radio />} label="여성" />
                                    <FormControlLabel value="M" control={<Radio />} label="남성" />
                                </RadioGroup>
                                <TextField id="nickname"
                                    label={UserModel.Label.nickname}
                                    variant="outlined"
                                    value={userModel?.getColumnValue('nickname')}
                                    className="w-full"
                                    onChange={(event: React.ChangeEvent<HTMLInputElement>) => {
                                        onChanged('nickname', event.target.value);
                                    }}
                                />

                            </Stack>
                        </Stack>
                        <Divider />
                        <Stack direction={'row'} spacing={2}
                            style={{
                                width: '100%',
                                justifyContent: 'flex-end'
                            }}
                        >
                            <LoadingButton
                                variant="contained" color="primary"
                                loading={isLoading}
                                disabled={validErr() !== undefined}
                                onClick={() => {
                                    const ftag = `${TAG},onClick(),`;
                                    // console.log(ftag, 'postCtx.post=', postCtx.post);
                                    onClickSubmit();
                                }}
                                style={{
                                    width: '150px',
                                }}
                            >
                                등록
                            </LoadingButton>
                        </Stack>
                    </Stack>
                </Stack>
            </Card>
        </Container>
    )
}