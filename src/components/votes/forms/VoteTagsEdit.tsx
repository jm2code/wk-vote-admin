"use client";

import React, { useState } from "react";
import {
    TextField,
    Box,
    Button,
    Stack,
    Accordion,
    AccordionSummary,
    AccordionDetails,
} from "@mui/material";
import {
    Typography,
    Chip,
    InputAdornment,
} from "@mui/material";

import { useStepperVote } from "./useStepperVote";
import { useTagList } from "@/hooks/useTagList";
import { useVote } from "@/hooks/useVote";
import ExpandMoreIcon from '@mui/icons-material/ExpandMore';

import _ from 'lodash';
import { LoadingButton } from "@mui/lab";


export const VoteTagsEdit = () => {
    const {
        activeStep,
        handleNext,
        handleBack,
        handleReset,
    } = useStepperVote();

    const {
        tagList,
        tags_list,
    } = useTagList();

    const {
        isLoading,
        voteModel,
        vote_update,
    } = useVote();

    const [tags, set_tags] = useState(voteModel.attrs.tags);
    const [newTag, set_newTag] = useState('');

    React.useEffect(() => {
        tags_list();
    }, []);


    const handleAddTag = (tag: string) => {
        if (tag && !tags.includes(tag) && tags.length < 5) {
            const m = [...tags, tag];
            voteModel.attrs.tags = _.uniq(m);
            set_tags(voteModel.attrs.tags);
            set_newTag("");
        }
    };
    const handleRemoveTag = (tagToRemove: string) => {
        voteModel.attrs.tags = _.uniq(tags.filter((tag) => tag !== tagToRemove));
        set_tags(voteModel.attrs.tags);
    };

    return (
        <Accordion>
            <AccordionSummary
                expandIcon={<ExpandMoreIcon />}
            >
                <Typography component="span"
                    sx={{ width: '33%', flexShrink: 0 }}
                >
                    연관 검색어
                </Typography>
                {/* <Typography component="span" sx={{ color: 'text.secondary' }}>
                    {voteModel.getColumnValue('voteStart')}
                </Typography> */}
            </AccordionSummary>
            <AccordionDetails>

                <Stack spacing={2}>
                    <Stack direction="row" spacing={1} sx={{ mb: 2 }}>
                        {tagList.map((category) => (
                            <Chip
                                key={category}
                                label={category}
                                onClick={() => handleAddTag(category)}
                                color={tags.includes(category) ? "primary" : "default"}
                            />
                        ))}
                    </Stack>
                    <TextField
                        fullWidth
                        value={newTag}
                        onChange={(e) => set_newTag(e.target.value)}
                        onKeyPress={(e) => {
                            if (e.key === "Enter") {
                                handleAddTag(newTag);
                            }
                        }}
                        placeholder="직접 입력 (Enter로 추가)"
                        InputProps={{
                            startAdornment: (
                                <InputAdornment position="start">#</InputAdornment>
                            ),
                        }}
                    />
                    <Box sx={{ mt: 1 }}>
                        {tags.map((tag) => (
                            <Chip
                                key={tag}
                                label={tag}
                                onDelete={() => handleRemoveTag(tag)}
                                sx={{ m: 0.5 }}
                            />
                        ))}
                    </Box>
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
                            variant="outlined"
                            onClick={() => {
                                vote_update({
                                    tags: voteModel.attrs.tags,
                                });
                            }}
                            style={{ width: '150px' }}
                        >
                            저장
                        </LoadingButton>
                    </Stack>
                </Stack>
            </AccordionDetails>
        </Accordion>


    )
}