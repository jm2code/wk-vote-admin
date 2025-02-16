import { DeleteConfirmDlg } from "@/components/dialog/DeleteConfirmDlg";
import MenuConfig from "@/config/MenuConfig";
import { useVote } from "@/hooks/useVote";
import { useSnackbar } from "@/provider/snackbar.provider";
import { LoadingButton } from "@mui/lab"
import { Fade } from "@mui/material"
import { useRouter } from "next/navigation";
import React from "react";


export const VoteRmButton = () => {
    const TAG = 'VoteRmButton:';
    const {
        isLoading,
        voteModel,
        vote_delete,
    } = useVote();

    const [target, set_target] = React.useState<any>(undefined);
    const sb = useSnackbar();
    const router = useRouter();

    const handleOnClose = async (target?: any) => {
        const ftag = `${TAG}handleOnClose(),`;
        // console.log(ftag, 'target=', target);
        set_target(undefined);

        if (target) {
            const res = await vote_delete();
            if (res) {
                router.replace(MenuConfig.Cfg.votes.path);
                sb(`삭제 되었습니다.`, 'success');
            }
        }
    }

    return (
        <>
            <Fade in={voteModel ? true : false} timeout={1000}>
                <LoadingButton
                    loading={isLoading}
                    variant="outlined"
                    color="warning"
                    onClick={() => {
                        set_target(voteModel);
                    }}
                    style={{ width: '150px' }}
                >
                    투표 삭제
                </LoadingButton>
            </Fade>
            <DeleteConfirmDlg
                target={target}
                handleClose={handleOnClose}
                title='삭제 확인'
                message={`투표를 삭제하시겠습니까?`}
            ></DeleteConfirmDlg>
        </>
    )
}