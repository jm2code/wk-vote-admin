
import * as React from 'react';
import CssBaseline from '@mui/material/CssBaseline';
import { AdmAppBar } from '@/components/layout/AdmAppBar';
import { MenuDrawer } from './drawer/MenuDrawer';

export const AdmHeader = (
    props: {
        title?: string;
        isSub?: boolean;
    }
) => {
    return (
        <>
            <title>{props.title}</title>
            <CssBaseline />
            <AdmAppBar
                title={props.title}
                isSub={props.isSub}
            ></AdmAppBar>
            <MenuDrawer></MenuDrawer>

        </>
    )
}
