"use client";

import { useState } from "react";
import Image from "next/image";
import {
  TextField,
  Box,
  Typography,
  Button,
  Card,
  CardContent,
  Grid,
  Switch,
  FormControlLabel,
  Chip,
  InputAdornment,
  FormControl,
  Select,
  MenuItem,
  Stack,
} from "@mui/material";
import { PhotoCamera, Preview } from "@mui/icons-material";
import { styled } from "@mui/system";

const categories = [
  "패션",
  "개인일상",
  "유머",
  "물품",
  "인물",
  "문화예술스포츠",
];

const VisuallyHiddenInput = styled("input")`
  clip: rect(0 0 0 0);
  clip-path: inset(50%);
  height: 1px;
  overflow: hidden;
  position: absolute;
  white-space: nowrap;
  width: 1px;
`;

export const VoteAddPage2 = () => {
  const [title, setTitle] = useState("");
  const [options, setOptions] = useState([
    { type: "image", content: "", text: "" },
    { type: "image", content: "", text: "" },
  ]);
  const [tags, setTags] = useState<string[]>([]);
  const [newTag, setNewTag] = useState("");
  const [showResults, setShowResults] = useState(true);
  const [participationType, setParticipationType] = useState("public");
  const [password, setPassword] = useState("");

  const handleOptionChange = (
    index: number,
    field: "type" | "content" | "text",
    value: string
  ) => {
    const newOptions = [...options];
    newOptions[index] = { ...newOptions[index], [field]: value };
    setOptions(newOptions);
  };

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
    <Box sx={{ maxWidth: 1200, mx: "auto", p: 3 }}>
      <Typography variant="h4" gutterBottom>
        새로운 투표 만들기
      </Typography>

      <Card sx={{ mb: 3 }}>
        <CardContent>
          <TextField
            fullWidth
            label="투표 제목"
            value={title}
            onChange={(e) => setTitle(e.target.value)}
            placeholder="예: 오늘 먹고 싶은 음식은?"
            sx={{ mb: 3 }}
            inputProps={{ maxLength: 50 }}
          />

          <Grid container spacing={3} sx={{ mb: 3 }}>
            {options.map((option, index) => (
              <Grid item xs={12} md={6} key={index}>
                <Card>
                  <CardContent>
                    <Typography variant="h6" gutterBottom>
                      옵션 {index + 1}
                    </Typography>
                    <Box
                      sx={{
                        height: 200,
                        border: "1px dashed grey",
                        display: "flex",
                        justifyContent: "center",
                        alignItems: "center",
                        mb: 2,
                      }}
                    >
                      {option.content ? (
                        <Image
                          src={option.content}
                          alt={`Option ${index + 1}`}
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
                          <VisuallyHiddenInput type="file" accept="image/*" />
                        </Button>
                      )}
                    </Box>
                    <TextField
                      fullWidth
                      label="텍스트 설명"
                      value={option.text}
                      onChange={(e) =>
                        handleOptionChange(index, "text", e.target.value)
                      }
                      inputProps={{ maxLength: 100 }}
                    />
                  </CardContent>
                </Card>
              </Grid>
            ))}
          </Grid>

          <Box sx={{ mb: 3 }}>
            <Typography variant="h6" gutterBottom>
              연관 검색어 (최소 3개)
            </Typography>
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

          <Grid container spacing={3} sx={{ mb: 3 }}>
            <Grid item xs={12} md={6}>
              <TextField
                fullWidth
                label="시작 시간"
                type="datetime-local"
                InputLabelProps={{ shrink: true }}
              />
            </Grid>
            <Grid item xs={12} md={6}>
              <TextField
                fullWidth
                label="종료 시간"
                type="datetime-local"
                InputLabelProps={{ shrink: true }}
              />
            </Grid>
          </Grid>

          <Box sx={{ mb: 3 }}>
            <FormControlLabel
              control={
                <Switch
                  checked={showResults}
                  onChange={(e) => setShowResults(e.target.checked)}
                />
              }
              label="투표 결과 즉시 공개"
            />
          </Box>

          <FormControl fullWidth sx={{ mb: 3 }}>
            <Select
              value={participationType}
              onChange={(e) => setParticipationType(e.target.value as string)}
              displayEmpty
            >
              <MenuItem value="public">전체 공개</MenuItem>
              <MenuItem value="password">비밀번호 설정</MenuItem>
              <MenuItem value="link">링크로만 참여 가능</MenuItem>
            </Select>
            {participationType === "password" && (
              <TextField
                sx={{ mt: 2 }}
                type="password"
                label="비밀번호 설정"
                value={password}
                onChange={(e) => setPassword(e.target.value)}
              />
            )}
          </FormControl>

          <Box sx={{ display: "flex", gap: 2, justifyContent: "flex-end" }}>
            <Button variant="contained" color="primary">
              투표 만들기
            </Button>
          </Box>
        </CardContent>
      </Card>
    </Box>
  );
};
