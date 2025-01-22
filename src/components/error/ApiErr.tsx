// import PrimaryBtn from "@/components/button/PrimaryBtn";
import React from "react";
import { MdErrorOutline } from "react-icons/md"
import PrimaryBtn from "../button/PrimaryBtn";

//////////
const ApiErr = (
    props: {
        error: Error;
        onResult?: (any?) => void;
    }
) => {
    //////////
    const TAG = `ConfirmPw`;
    //////////

    //////////
    //////////
    return (
        <>
            <div className="w-[300px] shadow-[0px_3px_16px_rgba(0,_0,_0,_0.08)] rounded-lg bg-red-700 max-w-[400px] h-[207px] flex flex-col items-center justify-start gap-[24px] text-left text-xs text-white p-5">
                <div className="self-stretch rounded-t-lg rounded-b-none bg-error h-12 flex flex-col items-center justify-center py-0 px-5 box-border">

                    <b className="self-stretch flex-1 relative flex items-center bg-red-700 text-sm">
                        <MdErrorOutline className="text-[#fff] mr-1" />
                        ERROR
                    </b>
                </div>
                <div className="self-stretch h-[70px] flex flex-col items-center justify-center py-0 px-4 box-border gap-[6px] text-center text-sm text-text-text-small-light">
                    <div className="self-stretch relative leading-[20px] whitespace-pre-line">
                        {props.error.message}
                    </div>
                </div>
                <div className="self-stretch flex flex-row items-start justify-center gap-[40px] py-5">
                    <PrimaryBtn
                        title="확인"
                        size='sm'
                        styleClass='min-w-[100px]'
                        semantic="danger"
                        onClick={
                            () => {
                                props.onResult(true);
                            }
                        }
                    >
                    </PrimaryBtn>
                </div>
            </div>
        </>
    );
    //////////
}
//////////
export default ApiErr;