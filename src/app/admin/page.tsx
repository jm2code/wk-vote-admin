'use client'

import { ClLoader } from "@/components/spinner/ClLoader";
import MenuConfig from "@/config/MenuConfig";
import { useMe } from "@/hooks/useMe";
import { UserModel } from "@/models/users/UserModel";
import ApiService from "@/service/api.service";
import { useRouter } from "next/navigation";
import React from "react";


export default function Page() {
  const TAG = 'Page:';

  const router = useRouter();
  const {
    me,
    loadMe,
  } = useMe();

  React.useEffect(() => {
    // if (!me) {
    //   if (!ApiService.inst.access_token) {
    //     router.replace(MenuConfig.Cfg.login.path);
    //     return;
    //   }
    //   loadMe();
    //   return;
    // }
    // console.log(TAG, 'userLevel=', me?.attrs?.userLevel);
    switch (me?.userLevel) {
      case UserModel.UserLevel.system:
      case UserModel.UserLevel.admin:
        {
          router.replace(`${MenuConfig.Cfg.dashboard.path}`);
          return;
        }
    }
    // router.replace(`${MenuConfig.Cfg.login.path}`);
    router.replace(`${MenuConfig.Cfg.votes.path}`);
  }, [me]);

  return (
    <ClLoader />
  );
}
