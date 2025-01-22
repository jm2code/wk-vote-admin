'use client'

import { AdminsPage } from "@/components/admins/AdminsPage";
import { AdmLayout } from "@/components/layout/AdmLayout";
import { UnderDevelop } from "@/components/layout/UnderDevelop";
import { VoteListPage } from "@/components/votes/VoteListPage";
import MenuConfig from "@/config/MenuConfig";
import React from "react";

export default function Page() {

  const pageConfig = MenuConfig.Cfg.votes;

  return (
    <AdmLayout title={pageConfig.title}>
      <VoteListPage></VoteListPage>
    </AdmLayout>
  );
}
