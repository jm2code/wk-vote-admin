'use client'

import { AdminAddPage } from "@/components/admins/AdminAddPage";
import { AdminsPage } from "@/components/admins/AdminsPage";
import { AdmLayout } from "@/components/layout/AdmLayout";
import { UnderDevelop } from "@/components/layout/UnderDevelop";
import MenuConfig from "@/config/MenuConfig";
import React from "react";

export default function Page() {

  const pageConfig = MenuConfig.Cfg.votes.children.add;

  return (
    <AdmLayout title={pageConfig.title}
      isSub
    >
      <AdminAddPage />
      {/* <AdminsPage></AdminsPage> */}
      {/* <UnderDevelop /> */}
    </AdmLayout>
  );
}
