import React, { useState, useEffect } from "react";
import { useEditor, EditorContent } from "@tiptap/react";
import StarterKit from "@tiptap/starter-kit";
import TextStyle from "@tiptap/extension-text-style";
import FontSize from "@tiptap/extension-font-size";
import Underline from "@tiptap/extension-underline";
import TextAlign from "@tiptap/extension-text-align";
import Color from "@tiptap/extension-color";
import Highlight from "@tiptap/extension-highlight";
import { styled } from "@mui/material/styles";
import {
  Box,
  IconButton,
  Popover,
  Stack,
  Tooltip,
  Typography,
  Paper,
  Dialog,
  DialogTitle,
  DialogContent,
  DialogActions,
  Button,
  TextField,
} from "@mui/material";
import {
  FormatBold,
  FormatItalic,
  FormatUnderlined,
  FormatAlignLeft,
  FormatAlignCenter,
  FormatAlignRight,
  FormatColorFill,
  FormatColorText,
  FormatSize,

} from "@mui/icons-material";

// 스타일된 컴포넌트 정의
const MenuContainer = styled(Paper)(({ theme }) => ({
  padding: theme.spacing(1),
  backgroundColor: "#A1A1A1",
  borderRadius: theme.spacing(2),
  display: "flex",
  gap: theme.spacing(0.5),
  position: "sticky",
  top: theme.spacing(2),
  zIndex: 1000,
  marginBottom: theme.spacing(2),
  boxShadow: "0 2px 4px rgba(0,0,0,0.2)",
  "& .MuiIconButton-root": {
    color: "rgba(255, 255, 255, 0.9)",
    padding: theme.spacing(0.5),
    transition: "all 0.2s ease",
    "&:hover": {
      backgroundColor: "rgba(255, 255, 255, 0.1)",
      transform: "translateY(-1px)",
    },
    "&.active": {
      backgroundColor: theme.palette.primary.main,
      color: "#fff",
    },
  },
}));

const ColorButton = styled(IconButton)(({ color }) => ({
  backgroundColor: color,
  width: 25,
  height: 25,
  margin: 2,
  "&:hover": {
    backgroundColor: color,
    opacity: 0.8,
  },
}));

const COLORS = [
  "#000000",
  "#FFFFFF",
  "#FF0000",
  "#00FF00",
  "#0000FF",
  "#FFFF00",
  "#FF00FF",
  "#00FFFF",
  "#FFA500",
  "#800080",
];

const FONT_SIZES = [
  { label: "작게", value: "12px" },
  { label: "기본", value: "16px" },
  { label: "크게", value: "20px" },
  { label: "매우 크게", value: "24px" },
];


export const TipTapEditor = (props: { title: string }) => {
  // 1. 모든 상태(state) 훅을 최상단에 배치
  const [colorAnchor, setColorAnchor] = useState<null | HTMLElement>(null);
  const [fontSizeAnchor, setFontSizeAnchor] = useState<null | HTMLElement>(
    null
  );
  const [colorType, setColorType] = useState("text");

  // 2. useEditor 훅 호출
  const editor = useEditor({
    extensions: [
      StarterKit,
      TextStyle,
      FontSize,
      Underline,
      TextAlign.configure({
        types: ["paragraph", "heading"],
      }),
      Color,
      Highlight.configure({ multicolor: true }),
    ],
    content: "<p>텍스트를 입력하세요...</p>",
  });

  // 3. useEffect 훅을 다른 훅들 뒤에 배치

  // 4. 일반 함수들은 훅들 다음에 배치
  const handleColorClick = (event: React.MouseEvent<HTMLElement>) => {
    setColorAnchor(event.currentTarget);
  };

  const handleFontSizeClick = (event: React.MouseEvent<HTMLElement>) => {
    setFontSizeAnchor(event.currentTarget);
  };


  if (!editor) {
    return null;
  }

  return (
    <Box sx={{ maxWidth: "800px", mx: "auto", mt: 4, position: "relative" }}>
      <Typography variant="h6" gutterBottom>
        {props.title}
      </Typography>

      <MenuContainer elevation={3}>
        <Tooltip title="굵게">
          <IconButton
            className={editor.isActive("bold") ? "active" : ""}
            onClick={() => editor.chain().focus().toggleBold().run()}
          >
            <FormatBold fontSize="small" />
          </IconButton>
        </Tooltip>

        <Tooltip title="기울임">
          <IconButton
            className={editor.isActive("italic") ? "active" : ""}
            onClick={() => editor.chain().focus().toggleItalic().run()}
          >
            <FormatItalic fontSize="small" />
          </IconButton>
        </Tooltip>

        <Tooltip title="밑줄">
          <IconButton
            className={editor.isActive("underline") ? "active" : ""}
            onClick={() => editor.chain().focus().toggleUnderline().run()}
          >
            <FormatUnderlined fontSize="small" />
          </IconButton>
        </Tooltip>

        <Tooltip title="왼쪽 정렬">
          <IconButton
            className={editor.isActive({ textAlign: "left" }) ? "active" : ""}
            onClick={() => editor.chain().focus().setTextAlign("left").run()}
          >
            <FormatAlignLeft fontSize="small" />
          </IconButton>
        </Tooltip>

        <Tooltip title="가운데 정렬">
          <IconButton
            className={editor.isActive({ textAlign: "center" }) ? "active" : ""}
            onClick={() => editor.chain().focus().setTextAlign("center").run()}
          >
            <FormatAlignCenter fontSize="small" />
          </IconButton>
        </Tooltip>

        <Tooltip title="오른쪽 정렬">
          <IconButton
            className={editor.isActive({ textAlign: "right" }) ? "active" : ""}
            onClick={() => editor.chain().focus().setTextAlign("right").run()}
          >
            <FormatAlignRight fontSize="small" />
          </IconButton>
        </Tooltip>

        <Tooltip title="글자 크기">
          <IconButton onClick={handleFontSizeClick}>
            <FormatSize fontSize="small" />
          </IconButton>
        </Tooltip>

        <Tooltip title="글자 색상">
          <IconButton
            onClick={(e) => {
              handleColorClick(e);
              setColorType("text");
            }}
          >
            <FormatColorText fontSize="small" />
          </IconButton>
        </Tooltip>

        <Tooltip title="배경 색상">
          <IconButton
            onClick={(e) => {
              handleColorClick(e);
              setColorType("background");
            }}
          >
            <FormatColorFill fontSize="small" />
          </IconButton>
        </Tooltip>

      </MenuContainer>

      {/* 색상 선택 팝오버 */}
      <Popover
        open={Boolean(colorAnchor)}
        anchorEl={colorAnchor}
        onClose={() => setColorAnchor(null)}
        anchorOrigin={{
          vertical: "bottom",
          horizontal: "left",
        }}
      >
        <Box sx={{ p: 1, display: "flex", flexWrap: "wrap", maxWidth: 200 }}>
          {COLORS.map((color) => (
            <ColorButton
              key={color}
              sx={{
                backgroundColor: color,
                border: color === "#FFFFFF" ? "1px solid #ccc" : "none",
              }}
              onClick={() => {
                if (colorType === "text") {
                  editor.chain().focus().setColor(color).run();
                } else {
                  editor.chain().focus().setHighlight({ color }).run();
                }
                setColorAnchor(null);
              }}
            />
          ))}
        </Box>
      </Popover>

      {/* 글자 크기 선택 팝오버 */}
      <Popover
        open={Boolean(fontSizeAnchor)}
        anchorEl={fontSizeAnchor}
        onClose={() => setFontSizeAnchor(null)}
        anchorOrigin={{
          vertical: "bottom",
          horizontal: "left",
        }}
      >
        <Stack sx={{ p: 1 }}>
          {FONT_SIZES.map(({ label, value }) => (
            <Typography
              key={value}
              sx={{
                px: 2,
                py: 0.5,
                cursor: "pointer",
                "&:hover": { bgcolor: "action.hover" },
              }}
              onClick={() => {
                editor.chain().focus().setFontSize(value).run();
                setFontSizeAnchor(null);
              }}
            >
              {label}
            </Typography>
          ))}
        </Stack>
      </Popover>


      <EditorContent
        editor={editor}
        style={{
          border: "1px solid #ccc",
          borderRadius: "8px",
          padding: "16px",
          minHeight: "200px",
          background: "#fff",
          boxShadow: "0 2px 4px rgba(0,0,0,0.05)",
        }}
      />
    </Box>
  );
};
