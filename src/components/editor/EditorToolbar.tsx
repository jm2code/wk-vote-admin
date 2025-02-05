import React from "react";
import { useEditor, EditorContent } from "@tiptap/react";
import StarterKit from "@tiptap/starter-kit";
import TextStyle from "@tiptap/extension-text-style";
import FontSize from "@tiptap/extension-font-size";
import Underline from "@tiptap/extension-underline";
import Heading from "@tiptap/extension-heading";
import { Box, Button, MenuItem, Select, Toolbar, Typography } from "@mui/material";

export const EditorToolbar = () => {

    const editor = useEditor({
        extensions: [
          StarterKit,
          TextStyle,
          FontSize,
          Underline,
          Heading.configure({
            levels: [1, 2, 3],
          }),
        ],
        content: "<p>Start editing...</p>",
      });
    
      if (!editor) {
        return null;
      }

    return (
        <Box sx={{ maxWidth: "800px", mx: "auto", mt: 4, p: 2, border: "1px solid #ccc", borderRadius: 2 }}>
        <Typography variant="h6" gutterBottom>
          Rich Text Editor with MUI
        </Typography>
  
        {/* Toolbar */}
        <Toolbar sx={{ borderBottom: "1px solid #ddd", mb: 2, display: "flex", gap: 2 }}>
          {/* Undo */}
          <Button
            variant="outlined"
            size="small"
            onClick={() => editor.chain().focus().undo().run()}
            disabled={!editor.can().undo()}
          >
            Undo
          </Button>
  
          {/* Redo */}
          <Button
            variant="outlined"
            size="small"
            onClick={() => editor.chain().focus().redo().run()}
            disabled={!editor.can().redo()}
          >
            Redo
          </Button>
  
          {/* Heading */}
          <Select
            size="small"
            defaultValue=""
            // onChange={(e) =>
            //   editor.chain().focus().toggleHeading({ level: Number(e.target.value) }).run()
            // }
            displayEmpty
          >
            <MenuItem value="">Normal</MenuItem>
            <MenuItem value={1}>Heading 1</MenuItem>
            <MenuItem value={2}>Heading 2</MenuItem>
            <MenuItem value={3}>Heading 3</MenuItem>
          </Select>
  
          {/* Font Size */}
          <Select
            size="small"
            defaultValue="16px"
            onChange={(e) => editor.chain().focus().setFontSize(e.target.value).run()}
            displayEmpty
          >
            <MenuItem value="16px">Default</MenuItem>
            <MenuItem value="12px">Small</MenuItem>
            <MenuItem value="20px">Large</MenuItem>
            <MenuItem value="24px">Extra Large</MenuItem>
          </Select>
  
          {/* Bold */}
          <Button
            variant={editor.isActive("bold") ? "contained" : "outlined"}
            size="small"
            onClick={() => editor.chain().focus().toggleBold().run()}
          >
            B
          </Button>
  
          {/* Italic */}
          <Button
            variant={editor.isActive("italic") ? "contained" : "outlined"}
            size="small"
            onClick={() => editor.chain().focus().toggleItalic().run()}
          >
            I
          </Button>
  
          {/* Underline */}
          <Button
            variant={editor.isActive("underline") ? "contained" : "outlined"}
            size="small"
            onClick={() => editor.chain().focus().toggleUnderline().run()}
          >
            U
          </Button>
        </Toolbar>
  
        {/* Editor */}
        <EditorContent editor={editor} style={{ border: "1px solid #ccc", borderRadius: "4px", padding: "8px", minHeight: "200px" }} />
      </Box>
    )
}