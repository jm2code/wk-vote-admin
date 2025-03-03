import { Checkbox, Container, Dialog, Stack } from "@mui/material"
import { useQueryParams } from "@/hooks/useQueryParams";
import React from "react";
import { ToolBox } from "./ToolBox";
import { ColumnHeader } from "@/models/ui/ColumnHeader";
import { usePathname, useRouter } from "next/navigation";
import TwTable from "../table/TwTable";
import { ClLoader } from "../spinner/ClLoader";
import TableContainer from "../table/TableContainer";
import { useVoteList } from "@/hooks/useVoteList";
import { VoteModel } from "@/models/vote/VoteModel";


export const VoteListPage = () => {
    //////////
    const TAG = 'VoteListPage';
    //////////
    const {
        voteList,
        vote_list,
        isLoading,
        qpResult,
    } = useVoteList();
    const router = useRouter();
    const pathname = usePathname();
    const [qp] = useQueryParams();



    React.useEffect(() => {
        if (qp) {
            vote_list(qp);
        }
    }, [qp]);

    const columns = [
        new ColumnHeader('title', VoteModel.Label.title, 'none'),
        new ColumnHeader('displayOrder', VoteModel.Label.displayOrder, 'none'),
        new ColumnHeader('contentType', VoteModel.Label.contentType, 'none'),
        new ColumnHeader('listOpen', VoteModel.Label.visible, 'none'),
        new ColumnHeader('voteStart', VoteModel.Label.voteStart, 'none'),
        new ColumnHeader('voteEnd', VoteModel.Label.voteEnd, 'none'),
        new ColumnHeader('votedCount', VoteModel.Label.votedCount,),
        new ColumnHeader('commentCount', VoteModel.Label.commentCount,),
        new ColumnHeader('createdTs', '등록일', 'order_desc'),
    ]

    // if (userList.length === 0) {
    //     <ListEmpty isLoading={isLoading} />
    // }

    const renderItem = (item: VoteModel, index: number) => {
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
                                style={{
                                    maxWidth: '200px',
                                }}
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
                        voteList.map((item, index) => {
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