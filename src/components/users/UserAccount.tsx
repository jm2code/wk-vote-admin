import Box from '@mui/material/Box';
import Stack from '@mui/material/Stack';
import Typography from '@mui/material/Typography';
import { Alert, Card, Divider, Fade, Paper, Skeleton } from '@mui/material';
import { useUser } from '@/hooks/useUser';
import PrimaryBtn from '../button/PrimaryBtn';
import { useSnackbar } from '@/provider/snackbar.provider';
import React from 'react';
import { useRouter } from 'next/navigation';
import { UserModel } from '@/models/users/UserModel';
import { DeleteConfirmDlg } from '../dialog/DeleteConfirmDlg';
import { LoadingButton } from '@mui/lab';
import MenuConfig from '@/config/MenuConfig';
import { UserNickname } from './UserNickname';
import { ClLoader } from '../spinner/ClLoader';
// import { UserAcceptButton } from './UserAcceptButton';


export const UserAccount = () => {
    //////////
    const TAG = 'UserAccount';
    //////////

    const {
        userModel,
        isLoading,
        changed,
        isChanged,
        setValue,
        user_delete,
    } = useUser();
    const sb = useSnackbar();
    const [targetRm, set_targetRm] = React.useState<UserModel>();
    const router = useRouter();

    const onConfirm = async (user?: UserModel) => {
        const ftag = `onConfirm(),`;
        try {
            set_targetRm(undefined);
            if (!user) {
                return;
            }
            const res = await user_delete(user.objectId);
            //   await user.delete();
            if (res) {
                sb('삭제 처리 되었습니다.', 'success');
                router.replace(MenuConfig.Cfg.users.path);
            }
        } catch (err) {
            console.log(ftag, 'err=', err);
        }
    }

    if (!userModel) {
        return <ClLoader />
    }

    console.log(TAG, { userModel });

    return (
        <>
            <Card variant="outlined" className="w-full">
                {/* <Box sx={{ p: 2 }}> */}
                <UserNickname
                    userModel={userModel}
                />
                {/* <Stack
                        direction="row"
                        sx={{ justifyContent: 'space-between', alignItems: 'center' }}
                    >
                        <Typography gutterBottom variant="h5" component="div">
                            {userModel.getColumnValue('userId')}
                        </Typography>
                    </Stack>
                    <Typography variant="body2" sx={{ color: 'text.secondary' }}>
                        {userModel.objectId}
                    </Typography> */}
                {/* </Box> */}
                <Divider />
                <Box sx={{ p: 2 }} className="flex flex-row justify-between">
                    <Typography variant="body2" sx={{ color: 'text.secondary' }}>
                        Created At: {userModel?.getColumnValue('createdTs')}
                    </Typography>
                    <Stack direction={'row'} spacing={2}>
                        {/* {
                            userModel.attrs.state === 'pending' &&
                            <UserAcceptButton />
                        } */}
                        <LoadingButton
                            variant='outlined'
                            color='warning'
                            loading={isLoading}
                            onClick={() => {
                                const ftag = `${TAG},onClick(),`;
                                // set_targetRm(userModel);
                            }}
                            style={{
                                minWidth: '150px',
                            }}
                        >
                            계정 중지
                        </LoadingButton>

                        <LoadingButton
                            variant='outlined'
                            color='warning'
                            loading={isLoading}
                            onClick={() => {
                                const ftag = `${TAG},onClick(),`;
                                set_targetRm(userModel);
                            }}
                            style={{
                                minWidth: '150px',
                            }}
                        >
                            계정 삭제
                        </LoadingButton>
                        <DeleteConfirmDlg
                            target={targetRm}
                            handleClose={onConfirm}
                        ></DeleteConfirmDlg>
                    </Stack>
                </Box>
            </Card>

        </>
    )
}