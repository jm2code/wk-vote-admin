import MenuConfig from "@/config/MenuConfig";
import { UserModel } from "@/models/users/UserModel"
import { Button, Link } from "@mui/material";
import { useRouter } from "next/navigation";


export const UserLink = (
    props: {
        user: UserModel;
    }
) => {
    const TAG = 'UserLink:'
    const router = useRouter();
    return (
        <div className="flex flex-col gap-3">
            <Link href={`${MenuConfig.Cfg.users.children.detail.path}/${props.user?.objectId}`}>
                <Button>
                    <div className="flex gap-3">
                        <div
                            className="relative w-10 h-10 rounded-full overflow-hidden bg-gray-100 flex-shrink-0 cursor-pointer hover:opacity-80 transition-opacity"
                        >
                            <img
                                src={props.user?.avatar}
                                alt="Profile"
                                className="w-full h-full object-cover"
                            />
                        </div>
                        <div className="flex-1">
                            <div className="flex items-center gap-2 mb-1">
                                <span
                                    className="font-medium cursor-pointer hover:text-blue-600 transition-colors"
                                >
                                    {props.user?.attrs?.nickname}
                                </span>
                                <span className="text-sm text-gray-500">
                                    {/* {props.comment.getColumnValue('ago')} 전 */}
                                </span>
                                <div className="ml-auto">
                                </div>
                            </div>
                        </div>
                    </div>
                </Button>
            </Link>
        </div>
    )
}