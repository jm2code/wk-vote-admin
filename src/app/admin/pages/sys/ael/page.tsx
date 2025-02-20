'use client'

import dynamic from "next/dynamic";

import React from "react";
import Stack from '@mui/material/Stack';
import { Button, styled } from "@mui/material";
import { useTagList } from "@/hooks/useTagList";
import _ from 'lodash';
import { AdmLayout } from "@/components/layout/AdmLayout";
import ApiService from "@/service/api.service";

const ListItem = styled('li')(({ theme }) => ({
  margin: theme.spacing(0.5),
}));

export default function Page() {
  const TAG = 'Page:';

  const {
    tagList,
    tags_list,
    tags_update,
    isLoading,
    setValue,
  } = useTagList();

  const [tag, set_tag] = React.useState('');
  const [items, set_items] = React.useState([]);
  const DynamicReactJson = dynamic(() => import('react-json-view'), { ssr: false });

  React.useEffect(() => {
    loadItems();
  }, []);

  const loadItems = async () => {
    const ftag = `${TAG}loadItems(),`;
    try {
      const res = await ApiService.inst.reqAuthCmd('auth_email_list');
      console.log(ftag, { res });
      if (res.result) {
        set_items(res.result);
      }
    } catch (err) {
      console.log(ftag, { err });
    }
  }

  const onSubmit = async () => {
    const ftag = `${TAG}onSubmit(),`;
    try {
      await tags_update(tagList);
    } catch (err) {
      console.log(ftag, 'err=', err)
    }
  }


  return (
    <AdmLayout title={`메일 인증 대기 목록`}>
      <Stack spacing={2}>
        {
          items.map((item, index) => <>
            <DynamicReactJson
              key={item.id}
              name='data'
              theme={'pop'}
              src={item}
              style={{
                padding: '16px',
              }}
            />
          </>)
        }
      </Stack>
    </AdmLayout>
  );
}
