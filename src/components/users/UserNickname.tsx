import { UserModel } from "@/models/users/UserModel";
import { Zoom } from "@mui/material";
import Image from "next/image"


export const UserNickname = (
    props: {
        userModel: UserModel;
    }
) => {
    return (
        // <div className="w-full mb-6 rounded-lg border bg-white text-card-foreground shadow-sm">
        <div className="p-6">
            <div className="flex flex-col items-center md:flex-row md:items-center gap-4">
                <div className="relative w-24 h-24 rounded-full overflow-hidden">
                    <Image
                        src={props.userModel.avatar}
                        alt="프로필 이미지"
                        fill
                        className="object-cover"
                    />
                </div>
                <div className="flex-1">
                    <h2 className="text-2xl text-center md:text-left font-bold mb-2">
                        {props.userModel.attrs.nickname || "사용자"}
                    </h2>
                    <div className="flex gap-4">
                        <div>
                            <span className="text-sm font-semibold"
                                style={{
                                    opacity: .2,
                                }}
                            >
                                {props.userModel.objectId}
                            </span>
                            <span className="text-muted-foreground ml-1"
                                style={{
                                    opacity: .5,
                                }}
                            >
                                {props.userModel.attrs.authType}
                            </span>
                        </div>
                    </div>
                    <Zoom in={props.userModel.attrs.isTester} timeout={500}>
                        <div>
                            Test User : {props.userModel.attrs.phoneNumber}
                        </div>
                    </Zoom>
                </div>
            </div>
        </div>
        // </div>
    )
}