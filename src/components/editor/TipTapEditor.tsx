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
import FontFamily from '@tiptap/extension-font-family'
import { TtFontSize } from "./TtFontSize";
import { TtColor } from "./TtColor";
import { TtFontFamily } from "./TtFontFamily";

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



export const TipTapEditor = (props: { title: string }) => {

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
      FontFamily,
    ],
    content: "<p>텍스트를 입력하세요...</p>",
  });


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

        <TtFontSize
          onChooseFontSize={(fontSize) => {
            editor.chain().focus().setFontSize(fontSize).run();
          }}
        />

        <TtColor
          colorType="text"
          onChooseColor={(color) => {
            editor.chain().focus().setColor(color).run();
          }}
        />

        <TtColor
          colorType="background"
          onChooseColor={(color) => {
            editor.chain().focus().setHighlight({ color }).run();
          }}
        />
        <TtFontFamily 
          onChooseFontFamily={(fontFamily) => {
            editor.chain().focus().setFontFamily(fontFamily).run();
          }}
        />
      </MenuContainer>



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
