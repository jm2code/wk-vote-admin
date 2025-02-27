import Image from "next/image";
import {
    TextField,
    Box,
    Typography,
    Button,
    Card,
    CardContent,
} from "@mui/material";
import { PhotoCamera, Preview } from "@mui/icons-material";
import React from "react";
import { useVote } from "@/hooks/useVote";
import { IVoteOpt, VoteModel } from "@/models/vote/VoteModel";
import { VoteOption } from "@/models/vote/VoteOption";
import { FileResource } from "@/models/base/FileResource";

export const VotePhoto = (
    props: {
        opt: VoteOption;
    }
) => {
    const TAG = 'VotePhoto:';

    const {
        voteModel,
        setValue,
        voteValid,
    } = useVote();
    const fileInputRef = React.useRef<HTMLInputElement>(null);

    props.opt.frPhoto ||= new FileResource({
        fileClass: VoteModel.ModelName,
    });
    const [imgSrc, set_imgSrc] = React.useState(props.opt.frPhoto.fileLocalSrc || props.opt.frPhoto.fileUrl);
    const [attrs, set_attrs] = React.useState<IVoteOpt>(props.opt.attrs);

    console.log(TAG, { props });



    const handleFileChange = (e) => {
        const ftag = `${TAG}handleFileChange(),`;

        if (e.target.files?.length > 0) {
            const file = e.target.files[0];
            console.log(ftag, { file });
            props.opt.frPhoto.fileLocal = file;
            props.opt.frPhoto.fileLocalSrc = URL.createObjectURL(file);
            set_imgSrc(props.opt.frPhoto.fileLocalSrc);
            // const hc = voteModel.hasContent();
            // console.log(ftag, { hc, voteModel });
            setValue('voteValid', { ...voteValid, contentType: voteModel.hasContent() });
        }
    };

    return (

        <Card
            variant="outlined"
            style={{
                width: "100%",
            }}
        >
            <CardContent>
                {/* <Typography variant="h6" gutterBottom>
                    {props.opt.label}
                </Typography> */}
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
                <Box
                    sx={{
                        height: 200,
                        border: "1px dashed grey",
                        display: "flex",
                        justifyContent: "center",
                        alignItems: "center",
                        mb: 2,
                        width: "100%",
                    }}
                >
                    {imgSrc ? (
                        <Image
                            src={imgSrc}
                            alt={props.opt.label}
                            width={200}
                            height={200}
                            objectFit="cover"
                        />
                    ) : (
                        <Button
                            component="label"
                            variant="contained"
                            startIcon={<PhotoCamera />}
                        >
                            사진 업로드
                            <input
                                onChange={(e) => {
                                    handleFileChange(e);
                                }}
                                multiple={false}
                                ref={fileInputRef}
                                type='file'
                                accept="images/*"
                                hidden
                            />
                            {/* <VisuallyHiddenInput type="file" accept="image/*" /> */}
                        </Button>
                    )}
                </Box>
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
            </CardContent>
        </Card>
    );
}