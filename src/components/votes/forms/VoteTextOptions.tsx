import {
    Card,
    CardContent,
    Stack,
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
        setValue('voteValid', {...voteValid, contentType: voteModel.hasContent()});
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
                        <TipTapEditor
                            opt={option}
                            onChanged={onChanged}
                        />
                    </CardContent>
                </Card>
            ))}
        </Stack>
    );
}