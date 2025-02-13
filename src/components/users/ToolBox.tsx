


import { useParams, usePathname, useRouter } from "next/navigation";
import React from "react";
import { Button, Dialog, Fade, Paper, Stack, Tab } from "@mui/material";
import { useMe } from "@/hooks/useMe";
import CuSearchBox from "../ui/CuSearchBox";
import { useQueryParams } from "@/hooks/useQueryParams";
import Link from "next/link";
import { MdAdd } from "react-icons/md";
// import { UserStatusFilter } from "./UserStatusFilter";

export const ToolBox = () => {
    const [qp] = useQueryParams();
    const pathname = usePathname();
    const router = useRouter();
    const {
        me,
    } = useMe();

    const runQuery = () => {
        const ftag = `runQuery(),`;
        qp.addKeys = ['state'];
        const url = `${pathname}?${qp.queryString}`;
        // console.log(ftag, 'url=', url);
        router.replace(url, { shallow: true } as any);
    }

    if (!qp) {
        return null;
    }

    return (
        <Paper elevation={0} variant="outlined" className="p-4">
            <div className="flex flex-col md:flex-row gap-5 items-center justify-between">
                <Stack direction="row" spacing={2}>
                    {/* <UserStatusFilter /> */}
                    {/* <Link href={`${pathname}/add`}>
                        <Button
                            variant="contained" startIcon={<MdAdd />}
                            style={{
                                // color: 'white',
                                width: '150px',
                            }}
                        >
                            관리자 추가
                        </Button>
                    </Link> */}
                </Stack>

                <CuSearchBox
                    searchWord={qp.attrs.searchWord}
                    placeholder="이름, 이메일로 검색"
                    onChanged={(value) => {
                        if (!value) {
                            delete qp.attrs.searchWord;
                            runQuery();
                            return;
                        }
                        qp.attrs.searchWord = value;
                        runQuery();
                    }}
                // isLoading={isLoading}
                ></CuSearchBox>

            </div>
        </Paper>
    )
}