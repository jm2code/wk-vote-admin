import React, { useState, useEffect } from "react";

import {
    Button,
    IconButton,
    Popover,
    Stack,
    Tooltip,
    Typography,
} from "@mui/material";
import {
    FormatSize,
} from "@mui/icons-material";

const FONT_SIZES = [
    { label: "Noto Sans KR", value: "Noto Sans KR" },
    { label: "Inter", value: "Inter" },
    { label: "serif", value: "serif" },
    { label: "monospace", value: "monospace" },
    { label: "cursive", value: "cursive" },
];


export const TtFontFamily = (
    props: {
        onChooseFontFamily: (fontFamily: string) => void;
    }
) => {

    const [fontSizeAnchor, setFontSizeAnchor] = useState<null | HTMLElement>(
        null
    );

    const handleFontSizeClick = (event: React.MouseEvent<HTMLElement>) => {
        setFontSizeAnchor(event.currentTarget);
    };

    return (
        <>
            <Tooltip title="폰트">
                <Button
                    style={{
                        color: '#fff',
                        borderColor: '#fff',
                    }}
                    variant="outlined" onClick={handleFontSizeClick}>
                    {/* <FormatSize fontSize="small" /> */}
                    {FONT_SIZES[0].label}
                </Button>
            </Tooltip>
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
                                props.onChooseFontFamily(value);
                                setFontSizeAnchor(null);
                            }}
                        >
                            {label}
                        </Typography>
                    ))}
                </Stack>
            </Popover>
        </>
    )
}