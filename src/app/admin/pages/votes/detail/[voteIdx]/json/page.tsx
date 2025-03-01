'use client'

import dynamic from "next/dynamic";
import { AdmLayout } from "@/components/layout/AdmLayout";
import { ClLoader } from "@/components/spinner/ClLoader";
import MenuConfig from "@/config/MenuConfig";
import { useParams } from "next/navigation";
import React from "react";
import { UserModel } from "@/models/users/UserModel";
import { useVote } from "@/hooks/useVote";

export default function Page() {
  const TAG = 'Page:';

  const pageConfig = MenuConfig.Cfg.votes.children.detail;
  const {
    voteModel,
  } = useVote();

  // const params = useParams();
  // const voteIdx = Array.isArray(params.voteIdx) ? params.voteIdx[0] : params.voteIdx;

  // React.useEffect(() => {
  //   // console.log(TAG, 'fetchState=', fetchState);
  //   reset();
  //   vote_get(voteIdx);
  // }, []);
  const DynamicReactJson = dynamic(() => import('react-json-view'), { ssr: false });




  if (!voteModel) {
    return <ClLoader />
  }

  // console.log(TAG, 'userModel=', userModel);

  return (
    <AdmLayout
      title={voteModel ? `${pageConfig.title} - ${voteModel?.attrs?.title || ''}` : `${pageConfig.title} - loading ...`}
      isSub
    >
      <DynamicReactJson
        name={UserModel.ModelName}
        theme={'pop'}
        src={voteModel.attrs}
        style={{
          padding: '16px',
        }}
      />
    </AdmLayout>
  );
}
