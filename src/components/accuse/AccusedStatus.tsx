import React from "react";
import { useAccuse } from "@/hooks/useAccuse";
import { Card, CardContent, Divider, Stack, Typography } from "@mui/material"
import Radio from '@mui/material/Radio';
import RadioGroup from '@mui/material/RadioGroup';
import FormControlLabel from '@mui/material/FormControlLabel';
import { AccuseModel } from "@/models/accuse/AccuseModel";
import { LoadingButton } from "@mui/lab";
import { Try } from "@mui/icons-material";
import AccuseService from "@/service/AccuseService";

export const AccusedStatus = () => {
    const TAG = 'AccusedStatus:';
    const {
        accuseModel,
        isLoading,
        setValue,
    } = useAccuse();

    const [status, set_status] = React.useState(accuseModel.attrs.status);
    const Keys = Object.keys(AccuseModel.StatusName);

    const onSubmit = async () => {
        const ftag = `${TAG}onSubmit(),`;
        try {
            const res = await AccuseService.inst.accuse_status(accuseModel.objectId, status);
            if (res) {
                console.log(ftag, { res });
                accuseModel.attrs.status = status;
                setValue('accuseModel', accuseModel);
                // set_status(accuseModel.attrs.status);
            }
        } catch (err) {
            console.error(ftag, { err });
        }
    }

    return (
        <Card variant="outlined"
            style={{
                minWidth: '400px'
            }}
        >
            <CardContent>
                <Typography variant="h6"
                    style={{
                        margin: '1rem',
                    }}
                >신고 처리 상황</Typography>
                <Divider />
                <Stack spacing={2}
                    style={{
                        margin: '1rem',
                    }}
                >
                    <RadioGroup
                        row
                        value={status}
                        onChange={(e) => {
                            // onChanged(e.target.value);
                            set_status(e.target.value as "wait" | "done");
                        }}
                    >
                        {
                            Keys.map((key) => {
                                return (
                                    <FormControlLabel key={key} value={key} control={<Radio checked={status === key} />} label={AccuseModel.StatusName[key]} />
                                )
                            })
                        }
                    </RadioGroup>
                    <Stack
                        style={{
                            display: 'flex',
                            flexDirection: 'row',
                            width: '100%',
                            justifyContent: 'flex-end',
                        }}
                    >
                        <LoadingButton
                            loading={isLoading}
                            variant="contained"
                            onClick={onSubmit}
                            style={{ width: '150px' }}
                            disabled={isLoading || status === accuseModel.attrs.status}
                        >
                            저장
                        </LoadingButton>
                    </Stack>
                </Stack>
            </CardContent>
        </Card>
    )
}