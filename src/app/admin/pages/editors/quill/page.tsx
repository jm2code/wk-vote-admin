'use client'

import { AdminsPage } from "@/components/admins/AdminsPage";
import { AdmLayout } from "@/components/layout/AdmLayout";
import { UnderDevelop } from "@/components/layout/UnderDevelop";
import { VoteListPage } from "@/components/votes/VoteListPage";
import MenuConfig from "@/config/MenuConfig";
import React from "react";
import dynamic from "next/dynamic";
import HtmlEditor from "./HtmlEditor";
import { TipTapEditor } from "@/components/editor/TipTapEditor";
import { Stack } from "@mui/material";
import { EditorToolbar } from "@/components/editor/EditorToolbar";
const QuillEditor = dynamic(() => import('@/components/editor/QuillEditor'), { ssr: false });

export default function Page() {

  const pageConfig = MenuConfig.Cfg.votes;

  return (
    <AdmLayout title={'Quill Editor Tester'}>
      {/* <QuillEditor /> */}
      {/* <UnderDevelop /> */}
      <Stack spacing={5} direction={'row'}>
        {/* <TipTapEditor /> */}
        {/* <TipTapEditor />
        <TipTapEditor /> */}
      </Stack>

    </AdmLayout>
  );
}
