"use client";
//////////
import type { NextPage } from "next";
import { useRouter } from "next/navigation";
import React from "react";
import { useSnackbar } from "@/provider/snackbar.provider";
import { ClLoader } from "@/components/spinner/ClLoader";
//////////

//////////
export default function SessionPage() {
  //////////
  const TAG = 'SessionPage';
  //////////
  const [isLoading, set_isLoading] = React.useState(false);
  const router = useRouter();
  const sb = useSnackbar();
  //////////

  React.useEffect(() => {
    const ftag = `${TAG}:useEffect(),`;
    // console.log(ftag, 'subscribe...');
    loadMe();

  }, []);


  const loadMe = async () => {
    const ftag = `loadMe(),`;
    set_isLoading(true);
    router.replace('/admin');
    sb(`로그인 되었습니다.`, 'success');
  }



  //////////
  return (
    <>
      <ClLoader />
    </>
  );
  //////////
};
//////////
