'use client'


import { AdmLayout } from "@/components/layout/AdmLayout";
import { UnderDevelop } from "@/components/layout/UnderDevelop";
import { UserListPage } from "@/components/users/UserListPage";
import MenuConfig from "@/config/MenuConfig";
import React from "react";

export default function Page() {

  const pageConfig = MenuConfig.Cfg.users;

  return (
    <AdmLayout title={pageConfig.title}>
      {/* <div>
        사용자 목록, 사용자 세부 정보를 표시하는 페이지.
      </div> */}
      <UserListPage />
    </AdmLayout>
  );
}
