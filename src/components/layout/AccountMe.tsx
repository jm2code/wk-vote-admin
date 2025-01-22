import * as React from 'react';
import IconButton from '@mui/material/IconButton';
import AccountCircle from '@mui/icons-material/AccountCircle';
import MenuItem from '@mui/material/MenuItem';
import Menu from '@mui/material/Menu';
import { useRouter } from 'next/navigation';
import { ClSpinner } from '../spinner/ClSpinner';
import { useMe } from '@/hooks/useMe';
import { Stack } from '@mui/material';
import AuthService from '@/service/AuthService';

export const AccountMe = () => {

    const [anchorEl, setAnchorEl] = React.useState<null | HTMLElement>(null);
    const router = useRouter();
    const {
        isLoading,
        sign_out,
        loadMe,
        me,
    } = useMe();

    React.useEffect(() => {
        loadItems();
    }, []);

    const loadItems = async () => {
        const ftag = `loadItems(),`;
        await loadMe();
        if (!AuthService.inst.me) {
            router.push('/auth');
        }
        // console.log(ftag, 'me=', UserService.inst.me);
    }

    const handleChange = (event: React.ChangeEvent<HTMLInputElement>) => {
        //   setAuth(event.target.checked);
    };

    const handleMenu = (event: React.MouseEvent<HTMLElement>) => {
        setAnchorEl(event.currentTarget);
    };
    const handleClose = () => {
        setAnchorEl(null);
    };
    const onClickLogout = async () => {
        // setAnchorEl(null);
        await sign_out();
        router.push('/auth');
    };

    if (!me) {
        return <ClSpinner />;
    }

    return (
        <div>
            <Stack direction={'row'} spacing={0}
                style={{
                    display: 'flex',
                    flexDirection: 'row',
                    alignItems: 'center',
                    justifyItems: 'flex-end',
                    justifyContent: 'flex-end',
                    minWidth: '150px',
                }}
            >
                <Stack direction={'row'} spacing={1}>
                    <div
                        style={{
                            fontSize: '.8rem',
                            // opacity: .5,
                        }}
                    >
                        {me?.attrs?.userId} 
                        {/* <span>
                            ({UserModel.UserLevelName[me?.attrs?.userLevel]})
                        </span> */}
                        
                    </div>
                    {/* <div
                        style={{
                            fontSize: '.8rem',
                            opacity: .5,
                            // mWidth: '60px',   
                        }}
                    >
                        {UserModel.UserLevelName[me?.attrs?.userLevel]}
                    </div> */}
                </Stack>
                <IconButton
                    size="large"
                    aria-label="account of current user"
                    aria-controls="menu-appbar"
                    aria-haspopup="true"
                    onClick={handleMenu}
                    color="inherit"
                >
                    <AccountCircle />
                </IconButton>
            </Stack>
            <Menu
                id="menu-appbar"
                anchorEl={anchorEl}
                anchorOrigin={{
                    vertical: 'top',
                    horizontal: 'right',
                }}
                keepMounted
                transformOrigin={{
                    vertical: 'top',
                    horizontal: 'right',
                }}
                open={Boolean(anchorEl)}
                onClose={handleClose}
            >
                <MenuItem onClick={onClickLogout}>
                    로그아웃
                </MenuItem>
                {/* <MenuItem onClick={handleClose}>My account</MenuItem> */}
            </Menu>
        </div>
    )
}