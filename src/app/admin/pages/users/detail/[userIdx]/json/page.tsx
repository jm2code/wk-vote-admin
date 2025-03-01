'use client'

import dynamic from "next/dynamic";
import { AdminAddPage } from "@/components/admins/AdminAddPage";
import { AdminDetailPage } from "@/components/admins/AdminDetailPage";
import { AdminsPage } from "@/components/admins/AdminsPage";
import { AdmLayout } from "@/components/layout/AdmLayout";
import { UnderDevelop } from "@/components/layout/UnderDevelop";
import { ClLoader } from "@/components/spinner/ClLoader";
import { UserDetailPage } from "@/components/users/UserDetailPage";
import MenuConfig from "@/config/MenuConfig";
import { useUser } from "@/hooks/useUser";
import { useParams } from "next/navigation";
import React from "react";
import { UserModel } from "@/models/users/UserModel";

export default function Page() {
  const TAG = 'Page:';

  const pageConfig = MenuConfig.Cfg.users.children.detail;
  const {
    isLoading,
    userModel,
    reset,
    user_get,
  } = useUser();

  // const params = useParams();
  // const userIdx = Array.isArray(params.userIdx) ? params.userIdx[0] : params.userIdx;
  const DynamicReactJson = dynamic(() => import('react-json-view'), { ssr: false });


  // React.useEffect(() => {
  //   // console.log(TAG, 'fetchState=', fetchState);
  //   reset();
  //   user_get(userIdx);
  // }, []);

  // if (!userModel) {
  //   return <ClLoader />
  // }

  // console.log(TAG, 'userModel=', userModel);

  return (
    <AdmLayout
      title={userModel ? `${pageConfig.title} - ${userModel?.attrs?.userId || ''}` : `${pageConfig.title} - loading ...`}
      isSub
    >
      <DynamicReactJson
        name={UserModel.ModelName}
        theme={'pop'}
        src={userModel.attrs}
        style={{
          padding: '16px',
        }}
      />

      {/* <UserDetailPage /> */}
    </AdmLayout>
  );
}
