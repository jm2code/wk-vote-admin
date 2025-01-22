

import { ClColors } from '@/styles/ClColor';
import ListItem from '@mui/material/ListItem';
import ListItemButton from '@mui/material/ListItemButton';
import ListItemIcon from '@mui/material/ListItemIcon';
import ListItemText from '@mui/material/ListItemText';
import { usePathname, useRouter } from 'next/navigation';
import React from 'react';

export const SubMenuItem = (
    props: {
        menu?: any,
        // title: string,
    }
) => {
    const TAG = 'SubMenuItem';
    const router = useRouter();
    const pathName = usePathname();

    const [active, setActive] = React.useState(false);  

    React.useEffect(() => {
        if (pathName) {
            // console.log(TAG, 'path=', props.menu.path, pathName);
            setActive(pathName.startsWith(props.menu.path))
        }
    }, [pathName]);

    // console.log(TAG, 'active=', active, props.menu.path);

    // const active = () => {
    //     return pathName.startsWith(props.menu.path);
    // }

    return (
        <ListItemButton sx={{
            pl: 4,
            backgroundColor: active ? ClColors.primary : 'transparent',
        }}
            onClick={() => {
                router.replace(props.menu.path);
            }}
        >
            <ListItemText>
                <span
                    style={{
                        fontSize: '.8rem',
                    }}
                >
                    {props.menu.title}
                </span>
            </ListItemText>
        </ListItemButton>
    )
}