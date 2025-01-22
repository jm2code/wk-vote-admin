//////////
import React from "react";
import { Backdrop } from "@mui/material";
import ApiErr from "@/components/error/ApiErr";
import EventService from "@/service/event.service";
//////////

//////////
const ErrDlgProvider = ({
    children
}) => {
    //////////
    const TAG = `ErrDlgProvider(),`;
    //////////

    const [error, set_error] = React.useState<Error>(undefined);

    React.useEffect(() => {
        const ftag = `${TAG}:useEffect(),`;
        // console.log(ftag, 'subscribe...');
        // set_error(undefined);
        const subscription = EventService.eventBus$.subscribe((event) => {
            // console.log(ftag, 'event=', event);
            if (event.eventName === EventService.Evt.error) {
                // set_error(event.eventData);
                onError(event.eventData);
            }
        });
        return () => {
            // console.log(ftag, 'unsubscribe...');
            subscription.unsubscribe();
        };
    }, []);

    const onError = async (error: Error) => {
        set_error(error);
    }



    //////////
    return (
        <>
            {children}
            {
                error &&
                <Backdrop open={error !== null} onClick={() => {
                    set_error(undefined);
                }}
                    sx={{ color: '#fff', zIndex: 9999, }}
                >
                    <div
                        onClick={(e) => {
                            e.stopPropagation();
                        }}
                    >
                        <ApiErr
                            error={error}
                            onResult={() => {
                                set_error(undefined);
                            }}
                        ></ApiErr>
                    </div>
                </Backdrop >
                // <ApiError error={error} onClose={() => { set_error(undefined) }}></ApiError>
            }
        </>
    );
    //////////
};
//////////
export default ErrDlgProvider;
//////////