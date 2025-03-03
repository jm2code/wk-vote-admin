import { useUser } from "@/hooks/useUser";
import { UserModel } from "@/models/users/UserModel";
import { useSnackbar } from "@/provider/snackbar.provider";
import { LoadingButton } from "@mui/lab";
import { useRouter } from "next/navigation";
import React from "react";
import { DeleteConfirmDlg } from "../dialog/DeleteConfirmDlg";
import ApiService from "@/service/api.service";


export const UserResumeButton = () => {
    //////////
    const TAG = 'UserResumeButton';
    //////////

    const {
        userModel,
        isLoading,
        changed,
        isChanged,
        setValue,
        user_delete,
        user_update,
        user_get,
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
            // const res = await ApiService.inst.reqUserCmd(user.objectId);
            const res = await user_update({
                // objectId: userModel.objectId,
                state: 'stop',
            });
            if (res) {
                await user_get(userModel.objectId);
                sb('계정 사용이 중지 되었습니다.', 'success');
                // router.replace(MenuConfig.Cfg.users.path);
            }
        } catch (err) {
            console.log(ftag, 'err=', err);
        }
    }

    const onSubmit = async () => {
        const ftag = `onSubmit(),`;
        try {
            // const res = await ApiService.inst.reqUserCmd(user.objectId);
            const res = await user_update({
                // objectId: userModel.objectId,
                state: 'active',
            });
            if (res) {
                await user_get(userModel.objectId);
                // sb('계정 사용이 중지 되었습니다.', 'success');
                // router.replace(MenuConfig.Cfg.users.path);
            }
        } catch (err) {
            console.log(ftag, 'err=', err);
        }
    }

    return (
        <>
            <LoadingButton
                variant='outlined'
                // color='warning'
                loading={isLoading}
                onClick={onSubmit}
                style={{
                    minWidth: '150px',
                }}
            >
                계정 중지 해제
            </LoadingButton>
            <DeleteConfirmDlg
                title={'계정 중지 확인'}
                message={'계정 사용을 중지하시겠습니까?'}
                rightButtonTitle={'중지'}
                target={targetRm}
                handleClose={onConfirm}
            ></DeleteConfirmDlg>
        </>
    )
}