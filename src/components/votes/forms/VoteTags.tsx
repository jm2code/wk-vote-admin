"use client";

import { useState } from "react";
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

const categories = [
    "패션",
    "개인일상",
    "유머",
    "물품",
    "인물",
    "문화예술스포츠",
];



export const VoteTags = () => {
    const {
        activeStep,
        handleNext,
        handleBack,
        handleReset,
    } = useStepperVote();
    const [title, setTitle] = useState("");
    const [tags, setTags] = useState<string[]>([]);
    const [newTag, setNewTag] = useState("");
    const handleAddTag = (tag: string) => {
        if (tag && !tags.includes(tag) && tags.length < 5) {
            setTags([...tags, tag]);
            setNewTag("");
        }
    };
    const handleRemoveTag = (tagToRemove: string) => {
        setTags(tags.filter((tag) => tag !== tagToRemove));
    };

    return (
        <Stack spacing={2}>
            <Box sx={{ mb: 3 }}>
                {/* <Typography variant="h6" gutterBottom>
                    연관 검색어 (최소 3개)
                </Typography> */}
                <Stack direction="row" spacing={1} sx={{ mb: 2 }}>
                    {categories.map((category) => (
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
                    onChange={(e) => setNewTag(e.target.value)}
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