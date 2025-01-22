

import ListItem from '@mui/material/ListItem';
import ListItemButton from '@mui/material/ListItemButton';
import ListItemIcon from '@mui/material/ListItemIcon';
import ListItemText from '@mui/material/ListItemText';
import InboxIcon from '@mui/icons-material/MoveToInbox';
import { usePathname, useRouter } from 'next/navigation';
import React from 'react';
import { ClColors } from '@/styles/ClColor';

export const MainMenuItem = (
    props: {
        menu: any,
    }
) => {

    const router = useRouter();
    const pathName = usePathname();

    const [active, setActive] = React.useState(false);

    React.useEffect(() => {
        if (pathName) {
            // console.log(TAG, 'path=', props.menu.path, pathName);
            setActive(pathName.startsWith(props.menu.path))
        }
    }, [pathName]);

    return (
        <ListItemButton
            sx={{
                // backgroundColor: active ? ClColors.primary : 'transparent',
                // color: active ? 'white' : 'inherit',
            }}
            selected={active}
            onClick={() => {
                router.replace(props.menu.path);
            }}
        >
            <ListItemIcon>
                {props.menu.icon}
            </ListItemIcon>
            <ListItemText>
                <span
                    style={{
                        fontWeight: 'bold',
                        opacity: 0.8,
                    }}
                >{props.menu.title}</span>
            </ListItemText>
        </ListItemButton>
    )
}