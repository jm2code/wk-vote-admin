import {
    Card,
    CardContent,
    Stack,
    TextField,
} from "@mui/material";
import React from "react";
import { TipTapEditor } from "@/components/editor/TipTapEditor";
import { useVote } from "@/hooks/useVote";


export const VoteTextOptions = () => {
    const TAG = "VoteTextOptions:";

    const {
        voteModel,
        voteValid,
        setValue,
    } = useVote();

    const options = [
        voteModel.opt1,
        voteModel.opt2,
    ]

    const onChanged = () => {
        const ftag = `${TAG}onChanged(),`;
        // const hc = voteModel.hasContent();
        // // console.log(ftag, { hc, voteModel });
        // setValue('hasContent', hc);
        setValue('voteValid', { ...voteValid, contentType: voteModel.hasContent() });
    }

    return (
        <Stack spacing={2}
            direction={"row"}
            style={{
                width: "100%",
                display: "flex",
            }}
        >
            {options.map((option, index) => (
                <Card
                    key={index}
                    variant="outlined"
                    style={{
                        width: "100%",
                    }}
                >
                    <CardContent>
                        <Stack spacing={2}>
                            <TipTapEditor
                                opt={option}
                                onChanged={onChanged}
                            />
                            <TextField
                                fullWidth
                                label="옵션 문구"
                                value={option.attrs.text}
                                onChange={(e) => {
                                    option.attrs.text = e.target.value;
                                }}
                                placeholder="예: 오늘 먹고 싶은 음식은?"
                                sx={{ mb: 3 }}
                                inputProps={{ maxLength: 30 }}
                            />
                        </Stack>
                    </CardContent>
                </Card>
            ))}
        </Stack>
    );
}