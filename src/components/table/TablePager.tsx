'use client';

import { useParams, usePathname, useRouter } from "next/navigation";
import React from "react";
import Pagination from "../pager/Pagination";
import { PagerModel } from "../pager/PagerModel";
import QueryParams from "@/models/params/QueryParams";

//////////
export default function TablePager(
    props: {
        qp: QueryParams,
    }
) {
    //////////
    const TAG = 'TablePager';
    //////////

    //////////
    const router = useRouter();
    const pathname = usePathname();
    // //////////

    //////////
    return (
        <>
            <div className="py-5">
                <Pagination model={new PagerModel(props.qp)}
                    onChanged={(pageNo) => {
                        // console.log(TAG, 'onChanged(), pageNo=', pageNo);
                        props.qp.attrs.pageNo = pageNo;
                        router.replace(`${pathname}?${props.qp.queryString}`, { shallow: true } as any);
                    }}
                />
            </div>
        </>
    )
    //////////
}
//////////