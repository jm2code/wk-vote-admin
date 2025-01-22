'use client';

import { Card, Fade, Paper, TablePagination } from "@mui/material";
import React from "react";
import TableHeader from "./TableHeader";
import TablePager from "./TablePager";
import { ColumnHeader } from "@/models/ui/ColumnHeader";
import QueryParams from "@/models/params/QueryParams";


export default function TableContainer(
    props: {
        columns: ColumnHeader[];
        qp: QueryParams;
        isLoading?: boolean,
        children: React.ReactNode;
        checkBox?: React.ReactNode;
    }
) {
    return (
        <Fade in={true}>
            <Card elevation={0} variant="outlined" className="p-4 shadow-0">
                <div className="rounded-sm border-b border-t border-stroke bg-white">
                    <div className="flex flex-col overflow-x-auto sm:-mx-6 lg:-mx-8 min-w-full sm:px-6 lg:px-8">
                        <table
                            className="min-w-full text-left text-sm font-light">
                            <TableHeader columns={props.columns} qp={props.qp}
                                checkBox={props.checkBox}
                            />
                            <tbody>
                                {props.children}
                            </tbody>
                        </table>
                    </div>
                </div>
                <TablePager qp={props.qp}></TablePager>
            </Card>
        </Fade>
    )
}