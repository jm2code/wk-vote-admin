import * as React from 'react';
import Box from '@mui/material/Box';
import Toolbar from '@mui/material/Toolbar';
import { AdmHeader } from '@/components/layout/AdmHeader';
import { Fade } from '@mui/material';
import { DrawerWidth } from './drawer/MenuDrawer';

export const AdmLayout = (
    props: {
        children: React.ReactNode;
        title?: string;
        isSub?: boolean;
        nextButtonTitle?: string;
        onClickNext?: () => void
    }
) => {
    return (
        <div>
            <title>{props.title}</title>
            <Box sx={{ display: 'flex' }}>
                <AdmHeader
                    title={props.title}
                    isSub={props.isSub}
                ></AdmHeader>

                <Box
                    component="main"
                    sx={{ flexGrow: 1, p: 3, width: { sm: `calc(100% - ${DrawerWidth}px)` } }}
                >
                    <Toolbar />
                    <Fade in={true} timeout={500}>
                        <div>
                            {props.children}
                        </div>
                    </Fade>
                </Box>

            </Box>
        </div>
    );
}
