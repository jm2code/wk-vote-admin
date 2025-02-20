'use client'

import dynamic from "next/dynamic";

import { UnderDevelop } from "@/components/layout/UnderDevelop";
import React from "react";
import Chip from '@mui/material/Chip';
import Stack from '@mui/material/Stack';
import Paper from '@mui/material/Paper';
import InputBase from '@mui/material/InputBase';
import Divider from '@mui/material/Divider';
import IconButton from '@mui/material/IconButton';
import { Button, styled } from "@mui/material";
import AddIcon from '@mui/icons-material/Add';
import { useTagList } from "@/hooks/useTagList";
import _ from 'lodash';
import { LoadingButton } from "@mui/lab";
import { AdmLayout } from "@/components/layout/AdmLayout";
import AuthService from "@/service/AuthService";
import ApiService from "@/service/api.service";
import { AplItem } from "./AplItem";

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
      const res = await ApiService.inst.reqAuthCmd('auth_phone_list');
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
    <AdmLayout title={`폰번호 인증 대기 목록`}>
      <Stack spacing={0}>
        {
          items.map((item, index) =>
            <AplItem
              key={item.id} item={item}
            />
          )
        }
      </Stack>
    </AdmLayout>
  );
}
