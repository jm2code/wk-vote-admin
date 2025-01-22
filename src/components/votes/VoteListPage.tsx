import { Checkbox, Container, Dialog, Stack } from "@mui/material"
import { useQueryParams } from "@/hooks/useQueryParams";
import React from "react";
import { ToolBox } from "./ToolBox";
import { ColumnHeader } from "@/models/ui/ColumnHeader";
import { useUserList } from "@/hooks/useUserList";
import { usePathname, useRouter } from "next/navigation";
import ListEmpty from "../ui/ListEmpty";
import { UserModel } from "@/models/users/UserModel";
import TwTable from "../table/TwTable";
import { ClLoader } from "../spinner/ClLoader";
import TableContainer from "../table/TableContainer";


export const VoteListPage = () => {
    //////////
    const TAG = 'VoteListPage';
    //////////
    const {
        userList,
        user_list,
        isLoading,
        qpResult,
    } = useUserList();
    const router = useRouter();
    const pathname = usePathname();
    const [qp] = useQueryParams();



    React.useEffect(() => {
        if (qp) {
            qp.attrs.userLevel = UserModel.UserLevel.admin;
            user_list(qp);
        }
    }, [qp]);

    const columns = [
        new ColumnHeader('name', '이름', 'none'),
        new ColumnHeader('userId', '이메일', 'none'),
        new ColumnHeader('createdTs', '등록일', 'order_desc'),
        new ColumnHeader('updatedTs', '수정일', 'none'),
    ]

    // if (userList.length === 0) {
    //     <ListEmpty isLoading={isLoading} />
    // }

    const renderItem = (item: UserModel, index: number) => {
        return (
            <tr
                key={item.attrs.objectId}
                className={`${TwTable.tr}`}
                onClick={() => {
                    router.push(`${pathname}/detail/${item.attrs.objectId}`);
                }}
            >
                {
                    columns.map((column, index) => {
                        return (
                            <td key={column.code}
                                className={`${TwTable.td}`}
                            >
                                {item.getColumnValue(column.code)}
                            </td>
                        )
                    })
                }

            </tr>
        )
    }

    const renderBody = () => {
        if (columns.length === 0) {
            return <ClLoader />
        }
        // console.log(TAG, 'columns=', columns);

        return (
            <>
                <TableContainer
                    columns={columns}
                    qp={qpResult}
                    isLoading={isLoading}
                >
                    {
                        userList.map((item, index) => {
                            return (
                                renderItem(item, index)
                            )
                        })
                    }
                </TableContainer>
            </>
        )
    }

    return (
        <Container maxWidth="md">
            <Stack spacing={2}>
                <ToolBox />
                {renderBody()}
            </Stack>
        </Container>
    )
}