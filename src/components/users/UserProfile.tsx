import Box from '@mui/material/Box';
import Stack from '@mui/material/Stack';
import Typography from '@mui/material/Typography';
import { Alert, Card, Divider, Paper, Skeleton, TextField } from '@mui/material';
import { useUser } from '@/hooks/useUser';
import PrimaryBtn from '../button/PrimaryBtn';
import { useSnackbar } from '@/provider/snackbar.provider';
import { UserModel } from '@/models/users/UserModel';
import { LoadingButton } from '@mui/lab';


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
                            <TextField id="name"
                                label={UserModel.Label.name}
                                variant="outlined"
                                value={userModel?.getColumnValue('name')}
                                className="w-full"
                                onChange={(event: React.ChangeEvent<HTMLInputElement>) => {
                                    onChanged('name', event.target.value);
                                }}
                            />
                            <TextField id="company"
                                label={UserModel.Label.company}
                                variant="outlined"
                                value={userModel?.getColumnValue('company')}
                                className="w-full"
                                onChange={(event: React.ChangeEvent<HTMLInputElement>) => {
                                    onChanged('company', event.target.value);
                                }}
                            />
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