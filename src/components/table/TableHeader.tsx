'use client';


import QueryParams from "@/models/params/QueryParams";
import { ColumnHeader } from "@/models/ui/ColumnHeader";
import { Checkbox, Fade } from "@mui/material";
import { useParams, usePathname, useRouter, useSearchParams } from "next/navigation";
import React, { Suspense } from "react";
import { BiSortAlt2 } from "react-icons/bi";
import { BiSortDown } from "react-icons/bi";
import { BiSortUp } from "react-icons/bi";
import _ from "lodash";

//////////
export default function TableHeader(
    props: {
        columns: ColumnHeader[],
        qp: QueryParams,
        isLoading?: boolean,
        checkBox?: React.ReactNode;
    }
) {
    //////////
    const TAG = 'TableHeader';
    //////////

    //////////
    const [columns, set_columns] = React.useState<ColumnHeader[]>(props.columns);
    const router = useRouter();
    const params = useParams();
    const pathname = usePathname();
    const sp = useSearchParams();
    ////////

    React.useEffect(() => {
        ColumnHeader.updateOrders(columns, rebuildQp());
        // console.log(TAG, 'useEffect(), columns=', props.columns);
        // set_columns(_.clone(columns));
    }, [sp])

    React.useEffect(() => {
        ColumnHeader.updateOrders(columns, props.qp);
        // console.log(TAG, 'useEffect(), columns=', props.columns);
        set_columns(_.clone(columns));
    }, [props.qp])

    const rebuildQp = () => {
        const qp0 = new QueryParams();
        sp.forEach((value, key) => {
            // console.log(TAG, 'sp key=', key, 'value=', value);
            // qp0.set(key, value);
            qp0.attrs[key] = value;
        });
        return qp0;
    }

    const getIcon = (column: ColumnHeader) => {
        const ftag = `${TAG}getIcon(),`;


        if (!column.sort) {
            return;
        }
        // console.log(ftag, 'column=', column);

        switch (column.sort) {
            case ColumnHeader.Sort.asce: return <BiSortUp className="hover:opacity-70" />;
            case ColumnHeader.Sort.desc: return <BiSortDown className="hover:opacity-70" />;
            case ColumnHeader.Sort.none: return <BiSortAlt2 className="opacity-20 hover:opacity-80" />;
        }
    }

    const runQuery = () => {
        router.replace(`${pathname}?${props.qp.queryString}`, { shallow: true } as any);
    }

    const renderItem = (column: ColumnHeader) => {
        const ftag = `${TAG}:renderItem(${column.code}),`;

        if (column.code == 'checkBox') {
            return (
                props.checkBox
            )
        }

        return (
            <div
                key={column.code}
                className="flex flex-row items-center justify-start gap-1">
                {column.name}
                {
                    !props.isLoading &&
                    <button onClick={() => {
                        // console.log(ftag, 'onClick(), sort=', column.sort);
                        const order = column.toggle;
                        // console.log(ftag, 'order=', order);
                        props.qp.setOrder(order, column.code);
                        // console.log(TAG, 'onClick(), sort=', column.sort);
                        runQuery();
                    }}>
                        {getIcon(column)}
                    </button>
                }
            </div>
        )
    }

    //////////
    return (

        <Suspense>
            <thead
                className="border-b bg-gray-50 border-gray-200">
                <Fade in={true}>
                    <tr>
                        {
                            columns.map((column, index) => {
                                return (
                                    <th key={column.code} scope="col" className="px-2 py-2 text-sm">
                                        {renderItem(column)}
                                    </th>
                                )
                            })
                        }
                    </tr>
                </Fade>
            </thead>
        </Suspense>

    )
    //////////
}///