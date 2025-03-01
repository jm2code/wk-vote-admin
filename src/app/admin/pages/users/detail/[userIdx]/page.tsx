'use client'

import { AdminAddPage } from "@/components/admins/AdminAddPage";
import { AdminDetailPage } from "@/components/admins/AdminDetailPage";
import { AdminsPage } from "@/components/admins/AdminsPage";
import { AdmLayout } from "@/components/layout/AdmLayout";
import { UnderDevelop } from "@/components/layout/UnderDevelop";
import { UserDetailPage } from "@/components/users/UserDetailPage";
import MenuConfig from "@/config/MenuConfig";
import { useUser } from "@/hooks/useUser";
import React from "react";

export default function Page() {
  const TAG = 'Page:';

  const pageConfig = MenuConfig.Cfg.users.children.detail;
  const {
    isLoading,
    userModel,
  } = useUser();


  // console.log(TAG, 'userModel=', userModel);

  return (
    <AdmLayout
      title={userModel ? `${pageConfig.title} - ${userModel?.attrs?.nickname || ''}` : `${pageConfig.title} - loading ...`}
      isSub
    >
      <UserDetailPage />
      {/* <AdminsPage></AdminsPage> */}
      {/* <UnderDevelop /> */}
    </AdmLayout>
  );
}
