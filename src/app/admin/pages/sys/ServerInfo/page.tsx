'use client';

import { AdmLayout } from "@/components/layout/AdmLayout";
import ApiService from "@/service/api.service";
import { NextPage } from "next";
import dynamic from "next/dynamic";
import React from "react";
import ReactJson from 'react-json-view'


const NaServicePage: NextPage = () => {
    //////////
    const TAG = 'NaServicePage:';
    //////////

    const DynamicReactJson = dynamic(()=> import('react-json-view'), { ssr: false });
    const [result, set_result] = React.useState<any>({});


    React.useEffect(() => {
        const ftag = `${TAG}useEffect(),`;
        loadItems();
    }, []);


    const loadItems = async () => {
        const ftag = `${TAG}loadItems(),`;
        try {
            const res = await ApiService.inst.reqSysCmd('sys_conf_get', {
                key: 'api_server_info',
            });
            console.log(ftag, 'res=', res);
            if (res.result?.value) {
                console.log(ftag, 'value=', res.result.value);
                set_result(res.result);
            }
        } catch (err) {
            console.log(ftag, 'err=', err);
        }
    }

    return (
        <>
            <AdmLayout title={`서버 정보`}>
                <div>
                    {/* {JSON.stringify(result)} */}
                    <DynamicReactJson
                        name='OS Information'
                        theme={'pop'}
                        src={result.value}
                        style={{
                            padding: '16px',
                        }}
                    />
                </div>
            </AdmLayout>
        </>
    );
}

export default NaServicePage;