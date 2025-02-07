import React, { useState, useEffect } from "react";
import { styled } from "@mui/material/styles";
import {
    Box,
    IconButton,
    Popover,
    Stack,
    Tooltip,
} from "@mui/material";
import {
    FormatColorFill,
    FormatColorText,
} from "@mui/icons-material";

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


export const TtColor = (
    props: {
        colorType?: "text" | "background";
        onChooseColor?: (color: string) => void;
    }
) => {

    const [colorAnchor, setColorAnchor] = useState<null | HTMLElement>(null);

    const handleColorClick = (event: React.MouseEvent<HTMLElement>) => {
        setColorAnchor(event.currentTarget);
    };

    const getTitle = () => {
        switch (props.colorType) {
            case "text":
                return "글자 색상";
            case "background":
                return "배경 색상";
        }
    }

    const renderIcon = () => {
        switch (props.colorType) {
            case "text":
                return <FormatColorText fontSize="small" />;
            case "background":
                return <FormatColorFill fontSize="small" />
        }
    }

    return (
        <>
            <Tooltip title={getTitle()}>
                <IconButton
                    onClick={(e) => {
                        handleColorClick(e);
                    }}
                >
                    {renderIcon()}
                </IconButton>
            </Tooltip>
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
                                props.onChooseColor(color);
                                setColorAnchor(null);
                            }}
                        />
                    ))}
                </Box>
            </Popover>
        </>
    )
}