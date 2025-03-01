'use client'

import React from 'react'
import { useParams } from 'next/navigation'
import { useVote } from "@/hooks/useVote";
import { ClLoader } from '@/components/spinner/ClLoader'
import { useUser } from '@/hooks/useUser';

export const UserContainer = (props: {
  children: React.ReactNode;
}) => {
  const TAG = 'VoteLayout:';
  const {
    isLoading,
    userModel,
    reset,
    setValue,
    user_detail,
    user_get,
  } = useUser();

  const params = useParams();
  const userIdx = Array.isArray(params.userIdx) ? params.userIdx[0] : params.userIdx;


  React.useEffect(() => {
    return () => {
      reset();
      // setValue('voteModel', undefined);
    };
  }, []);

  const voteIdx = Array.isArray(params.voteIdx)
    ? params.voteIdx[0]
    : params.voteIdx;

  React.useEffect(() => {
    // console.log(TAG, 'fetchState=', fetchState);
    reset();
    user_detail(userIdx);
  }, []);

  if (!userModel) {
    return <ClLoader />
  }


  return (
    <div>
      {props.children}
    </div>
  )
}

