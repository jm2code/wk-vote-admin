'use client'

import { AdminAddPage } from "@/components/admins/AdminAddPage";
import { AdminsPage } from "@/components/admins/AdminsPage";
import { AdmLayout } from "@/components/layout/AdmLayout";
import { UnderDevelop } from "@/components/layout/UnderDevelop";
import { VoteAddPage } from "@/components/votes/VoteAddPage";
import MenuConfig from "@/config/MenuConfig";
import { useTagList } from "@/hooks/useTagList";
import React from "react";

export default function Page() {

  const pageConfig = MenuConfig.Cfg.votes.children.add;
  const {
    tags_list,
  } = useTagList();

  React.useEffect(() => {
    tags_list();
  }, []);

  return (
    <AdmLayout title={pageConfig.title}
      isSub
    >
      <VoteAddPage />
      {/* <AdminsPage></AdminsPage> */}
      {/* <UnderDevelop /> */}
    </AdmLayout>
  );
}
