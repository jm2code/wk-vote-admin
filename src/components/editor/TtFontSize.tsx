import React, { useState, useEffect } from "react";

import {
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
    { label: "작게", value: "12px" },
    { label: "기본", value: "16px" },
    { label: "크게", value: "20px" },
    { label: "매우 크게", value: "24px" },
];


export const TtFontSize = (
    props: {
        onChooseFontSize: (fontSize: string) => void;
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
            <Tooltip title="글자 크기">
                <IconButton onClick={handleFontSizeClick}>
                    <FormatSize fontSize="small" />
                </IconButton>
            </Tooltip>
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
                                props.onChooseFontSize(value);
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