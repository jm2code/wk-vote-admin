import * as React from 'react';
import AppBar from '@mui/material/AppBar';
import Box from '@mui/material/Box';
import CssBaseline from '@mui/material/CssBaseline';
import IconButton from '@mui/material/IconButton';
import MenuIcon from '@mui/icons-material/Menu';
import Toolbar from '@mui/material/Toolbar';
import Typography from '@mui/material/Typography';
import { useDrawer } from '@/hooks/useDrawer';
import ArrowBackIcon from '@mui/icons-material/ArrowBack';
import { useRouter } from 'next/navigation';

import AccountCircle from '@mui/icons-material/AccountCircle';
import MenuItem from '@mui/material/MenuItem';
import Menu from '@mui/material/Menu';
import { AccountMe } from './AccountMe';
import { Stack } from '@mui/material';
import { DrawerWidth } from './drawer/MenuDrawer';

export const AdmAppBar = (
    props: {
        title?: string;
        isSub?: boolean;
    }
) => {

    const {
        handleDrawerToggle,
    } = useDrawer();
    const router = useRouter();

    return (
        <AppBar
            position="fixed"
            sx={{
                width: { sm: `calc(100% - ${DrawerWidth}px)` },
                ml: { sm: `${DrawerWidth}px` },
                // flexGrow: 1
            }}
            style={{
                backgroundColor: '#fff',
                color: '#000',
            }}
            elevation={1}
            variant='outlined'
        >
            <Toolbar>
                <Stack style={{
                    width: '100%',
                    display: 'flex',
                    flexDirection: 'row',
                    justifyContent: 'space-between',
                    alignItems: 'center'
                }}>
                    <Stack
                        style={{
                            width: '100%',
                            display: 'flex',
                            flexDirection: 'row',
                            justifyContent: 'start',
                            alignItems: 'center'
                        }}
                    >
                        <IconButton
                            color="inherit"
                            aria-label="open drawer"
                            edge="start"
                            onClick={handleDrawerToggle}
                            sx={{ mr: 2, display: { sm: 'none' } }}
                        >
                            <MenuIcon />
                        </IconButton>
                        {
                            props.isSub &&
                            <IconButton
                                onClick={() => router.back()}
                                size="large"
                                edge="start"
                                color="inherit"
                                aria-label="menu"
                                sx={{ mr: 2 }}
                            >
                                <ArrowBackIcon />
                            </IconButton>
                        }
                        <Typography variant="h6" noWrap component="div">
                            {props.title}
                        </Typography>
                    </Stack>
                    <Stack>
                        {
                            !props.isSub &&
                            <AccountMe></AccountMe>
                        }
                    </Stack>
                </Stack>

            </Toolbar>
        </AppBar>
    )
}