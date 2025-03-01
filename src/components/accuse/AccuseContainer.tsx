'use client'

import React from 'react'
import { useParams } from 'next/navigation'
import { useVote } from "@/hooks/useVote";
import { ClLoader } from '@/components/spinner/ClLoader'
import { useAccuse } from '@/hooks/useAccuse';

export const AccuseContainer = (props: {
  children: React.ReactNode;
}) => {
  const TAG = 'AccuseContainer:';
  const { accuseModel, isLoading, accuse_get, reset, setValue } = useAccuse();
  const params = useParams();

  React.useEffect(() => {
    return () => {
      reset();
      // setValue('voteModel', undefined);
    };
  }, []);

  const accuseIdx = Array.isArray(params.accuseIdx)
    ? params.accuseIdx[0]
    : params.accuseIdx;

  React.useEffect(() => {
    if (accuseIdx) {
      // console.log('Loading vote:', voteIdx);
      accuse_get(accuseIdx);
    }
  }, [accuseIdx]);

  if (!accuseModel && isLoading) {
    return <ClLoader />;
  }

  return (
    <div>
      {props.children}
    </div>
  )
}

