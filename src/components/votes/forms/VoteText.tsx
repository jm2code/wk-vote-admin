import {
    Card,
    CardContent,
    Stack,
    TextField,
} from "@mui/material";
import React from "react";
import { TipTapEditor } from "@/components/editor/TipTapEditor";
import { useVote } from "@/hooks/useVote";
import { VoteOption } from "@/models/vote/VoteOption";
import { IVoteOpt } from "@/models/vote/VoteModel";


export const VoteText = (
    props: {
        opt: VoteOption;
    }
) => {
    const TAG = "VoteText:";

    const {
        voteModel,
        voteValid,
        setValue,
    } = useVote();

    const [attrs, set_attrs] = React.useState<IVoteOpt>(props.opt.attrs);

    const onChanged = () => {
        const ftag = `${TAG}onChanged(),`;
        // const hc = voteModel.hasContent();
        // // console.log(ftag, { hc, voteModel });
        // setValue('hasContent', hc);
        setValue('voteValid', { ...voteValid, contentType: voteModel.hasContent() });
    }

    return (
        <Card
            variant="outlined"
            style={{
                width: "100%",
            }}
        >
            <CardContent>
                <Stack spacing={2}>
                    <TextField
                        fullWidth
                        label={props.opt.attrs.label}
                        value={attrs.title || ''}
                        onChange={(e) => {
                            // console.log(TAG, 'attrs=', props.opt.attrs);
                            props.opt.attrs.title = e.target.value;
                            set_attrs({ ...attrs, title: e.target.value },);
                            // console.log(TAG, 'title=', props.opt.attrs.title);
                        }}
                        placeholder="예: 오늘 먹고 싶은 음식은?"
                        sx={{ mb: 3 }}
                        inputProps={{ maxLength: 30 }}
                    />
                    <TipTapEditor
                        opt={props.opt}
                        onChanged={onChanged}
                    />
                    <TextField
                        fullWidth
                        label="옵션 문구"
                        value={attrs.text || ''}
                        onChange={(e) => {
                            props.opt.attrs.text = e.target.value;
                            set_attrs({ ...attrs, text: e.target.value },);
                        }}
                        placeholder="예: 오늘 먹고 싶은 음식은?"
                        sx={{ mb: 3 }}
                        inputProps={{ maxLength: 30 }}
                    />
                </Stack>
            </CardContent>
        </Card>
    );
}