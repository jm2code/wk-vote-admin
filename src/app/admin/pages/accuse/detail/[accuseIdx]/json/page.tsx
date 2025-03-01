'use client'

import dynamic from "next/dynamic";
import { AdmLayout } from "@/components/layout/AdmLayout";
import { ClLoader } from "@/components/spinner/ClLoader";
import MenuConfig from "@/config/MenuConfig";
import { useParams } from "next/navigation";
import React from "react";
import { UserModel } from "@/models/users/UserModel";
import { useVote } from "@/hooks/useVote";
import { useAccuse } from "@/hooks/useAccuse";
import { AccuseModel } from "@/models/accuse/AccuseModel";

export default function Page() {
  const TAG = 'Page:';

  const pageConfig = MenuConfig.Cfg.accuse.children.detail;
  const {
    isLoading,
    accuseModel,
  } = useAccuse();

  const DynamicReactJson = dynamic(() => import('react-json-view'), { ssr: false });




  if (!accuseModel) {
    return <ClLoader />
  }

  // console.log(TAG, 'userModel=', userModel);

  return (
    <AdmLayout
      title={accuseModel ? `${pageConfig.title}` : `${pageConfig.title} - loading ...`}
      isSub
    >
      <DynamicReactJson
        name={AccuseModel.ModelName}
        theme={'pop'}
        src={accuseModel.attrs}
        style={{
          padding: '16px',
        }}
      />
    </AdmLayout>
  );
}
