"use client";

import React, { useState } from "react";
import {
    TextField,
    Box,
    Button,
    Stack,
} from "@mui/material";
import {
    Typography,
    Chip,
    InputAdornment,
} from "@mui/material";

import { useStepperVote } from "./useStepperVote";
import { useTagList } from "@/hooks/useTagList";
import { useVote } from "@/hooks/useVote";
import _ from 'lodash';


export const VoteTags = () => {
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
        voteModel,
        onChanged,
    } = useVote();

    // const [tags, setTags] = useState<string[]>([]);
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
        <Stack spacing={2}>
            <Box sx={{ mb: 3 }}>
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
            </Box>
            <Box sx={{ mb: 2 }}>
                <Button
                    disabled={tags.length < 3}
                    variant="contained"
                    onClick={handleNext}
                    sx={{ mt: 1, mr: 1 }}
                >
                    다음
                </Button>
                <Button
                    onClick={handleBack}
                    sx={{ mt: 1, mr: 1 }}
                >
                    뒤로
                </Button>
            </Box>
        </Stack>
    )
}