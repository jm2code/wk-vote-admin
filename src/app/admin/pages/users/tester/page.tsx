'use client'


import { AdmLayout } from "@/components/layout/AdmLayout";
import { UnderDevelop } from "@/components/layout/UnderDevelop";
import { UserListPage } from "@/components/users/UserListPage";
import MenuConfig from "@/config/MenuConfig";
import { Button } from "@mui/material";
import React from "react";
import ArrowRightIcon from '@mui/icons-material/ArrowRight';
import { TesterCreator } from "@/components/users/TesterCreator";

export default function Page() {

  return (
    <>
      <AdmLayout title={'테스트 사용자 생성'}>
        <TesterCreator />
      </AdmLayout >
    </>
  );
}
