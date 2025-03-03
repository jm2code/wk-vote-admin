import { Button, Dialog, DialogActions, DialogContent, DialogContentText, DialogTitle, Input } from "@mui/material"
import React from "react";


export const DeleteConfirmDlg = (
    props: {
        target: any;
        title?: string;
        message?: string;
        rightButtonTitle?: string;
        handleClose: (target?: any) => void;
    }
) => {
    ////////////
    const TAG = 'DeleteConfirmDlg';
    ////////////

    // console.log(TAG, 'props=', props);

    return (
        <>
            <Dialog
                onClose={() => {
                    props.handleClose();
                }}
                open={props.target !== undefined}>
                <DialogTitle
                    className="bg-red-50 text-error"
                >
                    {props.title || '삭제 확인'}
                </DialogTitle>
                <DialogContent
                    className="bg-red-50"
                >
                    <DialogContentText className="min-w-[320px]">
                        {props.message || '삭제하시겠습니까?'}
                    </DialogContentText>
                </DialogContent>
                <DialogActions
                    className="bg-red-50"
                >
                    <Button onClick={() => {
                        props.handleClose();
                    }}>
                        취소
                    </Button>
                    <Button type="submit"
                        color="error"
                        onClick={() => {
                            props.handleClose(props.target);
                        }}
                    >
                        {props.rightButtonTitle || '삭제'}
                    </Button>
                </DialogActions>
            </Dialog>
        </>
    )
}