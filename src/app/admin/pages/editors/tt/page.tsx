'use client'

import { AdmLayout } from "@/components/layout/AdmLayout";
import MenuConfig from "@/config/MenuConfig";
import React from "react";
import { TipTapEditor } from "@/components/editor/TipTapEditor";
import { Stack } from "@mui/material";
import { Rte } from "./Rte";

export default function Page() {

  const pageConfig = MenuConfig.Cfg.votes;

  return (
    <AdmLayout title={'Quill Editor Tester'}>
      <Stack spacing={5} direction={'row'}>
        <Rte />
      </Stack>

    </AdmLayout>
  );
}
