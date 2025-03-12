import { Checkbox, Container, Dialog, Stack } from "@mui/material"
import { useQueryParams } from "@/hooks/useQueryParams";
import React from "react";
import { ColumnHeader } from "@/models/ui/ColumnHeader";
import { useUserList } from "@/hooks/useUserList";
import { usePathname, useRouter } from "next/navigation";
import ListEmpty from "../ui/ListEmpty";
import { UserModel } from "@/models/users/UserModel";
import TwTable from "../table/TwTable";
import { ClLoader } from "../spinner/ClLoader";
import TableContainer from "../table/TableContainer";
import { useVoteList } from "@/hooks/useVoteList";
import { VoteModel } from "@/models/vote/VoteModel";
import { ToolBox } from "./ToolBox";
import { useAccuseList } from "@/hooks/useAccuseList";
import { AccuseModel } from "@/models/accuse/AccuseModel";


export const AccuseListPage = () => {
    //////////
    const TAG = 'AccuseListPage';
    //////////
    const {
        accuseList,
        accuse_list,
        isLoading,
        qpResult,
    } = useAccuseList();
    const router = useRouter();
    const pathname = usePathname();
    const [qp] = useQueryParams();



    React.useEffect(() => {
        if (qp) {
            qp.attrs.status ||= 'wait';
            accuse_list(qp);
        }
    }, [qp]);

    const columns = [
        new ColumnHeader('reporter', AccuseModel.Label.reporter,),
        new ColumnHeader('reported', AccuseModel.Label.reported,),
        new ColumnHeader('reason', AccuseModel.Label.reason,),
        new ColumnHeader('status', AccuseModel.Label.status, 'none'),
        new ColumnHeader('createdTs', AccuseModel.Label.createdTs, 'order_desc'),
    ]

    // console.log(TAG, { accuseList });


    const renderItem = (item: AccuseModel, index: number) => {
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
        if (accuseList.length === 0) {
            return <ListEmpty isLoading={isLoading} />
        }

        return (
            <>
                <TableContainer
                    columns={columns}
                    qp={qpResult}
                    isLoading={isLoading}
                >
                    {
                        accuseList.map((item, index) => {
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
        <Container maxWidth="lg">
            <Stack spacing={2}>
                <ToolBox />
                {renderBody()}
            </Stack>
        </Container>
    )
}