import Stack from '@mui/material/Stack';
import Typography from '@mui/material/Typography';
import { Alert, Card, Divider, Paper, Skeleton, TextField } from '@mui/material';
import { useUser } from '@/hooks/useUser';
import { useSnackbar } from '@/provider/snackbar.provider';
import { UserModel } from '@/models/users/UserModel';
import { LoadingButton } from '@mui/lab';
import Radio from '@mui/material/Radio';
import RadioGroup from '@mui/material/RadioGroup';
import FormControlLabel from '@mui/material/FormControlLabel';


export const UserProfile = () => {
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
    } = useUser();
    const sb = useSnackbar();

    const validErr = () => {
        if (!isChanged) {
            return `변경사항이 없습니다.`;
        }
    }

    const onClickSubmit = async () => {
        const ftag = `onClickSubmit(),`;
        try {
            const ve = validErr();
            if (ve) {
                sb(ve, 'error');
                return;
            }
            //   await user.update(changed);
            setValue('isChanged', false);
            setValue('changed', {});
            sb('저장되었습니다.', 'success');
        } catch (err) {
            console.log(ftag, 'err=', err);
        }
    }

    return (
        <>
            <Card variant="outlined" className="w-full p-4">
                <Stack spacing={4}>
                    <Stack
                        direction="row"
                        sx={{ justifyContent: 'space-between', alignItems: 'center' }}
                    >
                        <Typography gutterBottom variant="h5" component="div">
                            사용자 정보
                        </Typography>
                    </Stack>
                    <Stack spacing={2}>
                        <Stack spacing={2}>
                            <TextField id="nickname"
                                label={UserModel.Label.nickname}
                                variant="outlined"
                                value={userModel?.getColumnValue('nickname')}
                                className="w-full"
                                onChange={(event: React.ChangeEvent<HTMLInputElement>) => {
                                    onChanged('nickname', event.target.value);
                                }}
                            />
                            <TextField id="birthYear"
                                label={UserModel.Label.birthYear}
                                variant="outlined"
                                value={userModel?.getColumnValue('birthYear')}
                                className="w-full"
                                onChange={(event: React.ChangeEvent<HTMLInputElement>) => {
                                    onChanged('birthYear', Number(event.target.value));
                                }}
                            />
                            <RadioGroup
                                row
                                value={userModel.attrs.gender}
                                onChange={(e) => {
                                    onChanged('gender', e.target.value);
                                }}
                            >
                                <FormControlLabel value="F" control={<Radio />} label="여성" />
                                <FormControlLabel value="M" control={<Radio />} label="남성" />
                            </RadioGroup>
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
                                저장
                            </LoadingButton>
                        </Stack>
                    </Stack>
                </Stack>
            </Card>

        </>
    )
}