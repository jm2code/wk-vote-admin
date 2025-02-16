import React, { useState, useEffect } from "react";
import { useEditor, EditorContent, Editor } from "@tiptap/react";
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

import FontFamily from '@tiptap/extension-font-family'
import { EditorToolbar } from "./EditorToolbar";
import { IVoteOpt } from "@/models/vote/VoteModel";
import { on } from "events";
import { VoteOption } from "@/models/vote/VoteOption";



export const TipTapEditor = (
  props: {
    opt: VoteOption;
    onChanged: () => void;
  }) => {
  const TAG = "TipTapEditor:";

  const onUpdate = (arg: any) => {
    const ftag = `${TAG}onUpdate(),`;
    console.log(ftag, { arg });
    console.log(ftag, 'html=', arg.editor.getHTML());
    props.opt.attrs.contents = arg.editor.getHTML();
    props.onChanged();
  }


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
    // content: "<p>텍스트를 입력하세요...</p>",
    content: props.opt.attrs.contents,
    onUpdate: onUpdate,
  });



  if (!editor) {
    return null;
  }

  return (
    <Box sx={{ maxWidth: "800px", mx: "auto", mt: 4, position: "relative" }}>
      <Typography variant="h6" gutterBottom>
        {props.opt.title}
      </Typography>

      <EditorToolbar
        editor={editor}
      />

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
