'use client'

import { AccuseDetailPage } from "@/components/accuse/AccuseDetailPage";
import { AdminAddPage } from "@/components/admins/AdminAddPage";
import { AdminDetailPage } from "@/components/admins/AdminDetailPage";
import { AdminsPage } from "@/components/admins/AdminsPage";
import { AdmLayout } from "@/components/layout/AdmLayout";
import { UnderDevelop } from "@/components/layout/UnderDevelop";
import { VoteDetailPage } from "@/components/votes/VoteDetailPage";
import MenuConfig from "@/config/MenuConfig";
import { useAccuse } from "@/hooks/useAccuse";
import { useUser } from "@/hooks/useUser";
import { useVote } from "@/hooks/useVote";
import { useParams } from "next/navigation";
import React from "react";

export default function Page() {
  const TAG = 'Page:';

  const pageConfig = MenuConfig.Cfg.accuse.children.detail;
  const {
    accuseModel,
  } = useAccuse();

  // const params = useParams();
  // const voteIdx = Array.isArray(params.voteIdx) ? params.voteIdx[0] : params.voteIdx;

  // React.useEffect(() => {
  //   // console.log(TAG, 'fetchState=', fetchState);
  //   reset();
  //   vote_get(voteIdx);
  // }, []);

  // console.log(TAG, 'userModel=', userModel);

  return (
    <AdmLayout
      title={accuseModel ? `${pageConfig.title}` : `${pageConfig.title} - loading ...`}
      isSub
    >
      <AccuseDetailPage />
    </AdmLayout>
  );
}
