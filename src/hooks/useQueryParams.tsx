'use client';


import QueryParams from "@/models/params/QueryParams";
import { useSearchParams } from "next/navigation";
import React from "react";



export const useQueryParams = () => {

    const TAG = `useQueryParams`;

    const [qp, set_qp] = React.useState<QueryParams>();

    const sp = useSearchParams();

    React.useEffect(() => {
        const qpNew = new QueryParams();
        sp.forEach((value, key) => {
            // console.log(TAG, 'sp key=', key, 'value=', value);
            qpNew.attrs[key] = value; 
        });
        set_qp(qpNew);
    }, [sp]);

    return [qp] as const;
}
