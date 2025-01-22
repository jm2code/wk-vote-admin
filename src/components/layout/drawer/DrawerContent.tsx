import * as React from 'react';
import Divider from '@mui/material/Divider';
import List from '@mui/material/List';
import Toolbar from '@mui/material/Toolbar';
import Image from 'next/image';
import { useParams, useRouter } from 'next/navigation';
import { useMe } from '@/hooks/useMe';
import { ClLoader } from '../../spinner/ClLoader';
import { MainMenuItem } from './MainMenuItem';
import MenuConfig from '@/config/MenuConfig';
import { UserModel } from '@/models/users/UserModel';

export const DrawerContent = () => {
    const TAG = 'DrawerContent:';

    const router = useRouter();
    const params = useParams();

    // console.log(TAG, 'params=', params);

    const {
        me,
    } = useMe();
    const [mainMenus, set_smsMenus] = React.useState<any[]>();


    React.useEffect(() => {
        const ftag = `${TAG} useEffect(),`;
        if (me) {
            set_smsMenus(MenuConfig.getMenus(me.userLevel));
        }
    }, [me]);

    // console.log(TAG, 'me=', me);


    if (!me) {
        return (
            <ClLoader />
        )
    }

    // console.log(TAG, 'me=', me);
    // console.log(TAG, 'accMenus=', accMenus);
    // https://crazyup.monday.com/boards/7722026276/pulses/7989906623
    return (
        <div>
            <Toolbar
            style={{
                marginTop: '5vh',
                marginBottom: '5vh',
            }}
            >
                <Image
                    width={300}
                    height={100}
                    src={"/images/logo/archib-logo.png"}
                    alt="logo"
                    style={{
                        width: "auto",
                        height: "auto",
                    }}
                />
            </Toolbar>
            {/* <Divider /> */}
            {/* <div
                style={{
                    padding: '1rem',
                    textAlign: 'center',
                    fontSize: '1.2rem',
                    fontWeight: 'bold',
                }}
            >
                {UserModel.UserLevelName[me?.attrs?.userLevel]} 계정
            </div> */}
            <Divider />
            <List sx={{ width: '100%', maxWidth: 360, bgcolor: 'background.paper' }}>

                {
                    mainMenus?.map((menu, index) => {
                        return (
                            <MainMenuItem
                                key={index}
                                menu={menu}
                            />
                        )
                    })
                }
            </List>
            <Divider />
        </div >
    )
}