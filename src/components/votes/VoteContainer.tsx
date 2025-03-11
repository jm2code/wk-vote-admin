'use client'

import React from 'react'
import { useParams } from 'next/navigation'
import { useVote } from "@/hooks/useVote";
import { ClLoader } from '@/components/spinner/ClLoader'

export const VoteContainer = (props: {
  children: React.ReactNode;
  increaseViewCount?: string;
}) => {
  const TAG = 'VoteLayout:';
  const { voteModel, isLoading, vote_get, setValue,
    collect,
    vote_collect
  } = useVote();
  const params = useParams();

  React.useEffect(() => {
    return () => {
      setValue('voteModel', undefined);
    };
  }, []);

  const voteIdx = Array.isArray(params.voteIdx)
    ? params.voteIdx[0]
    : params.voteIdx;

  React.useEffect(() => {
    if (voteIdx) {
      // console.log('Loading vote:', voteIdx);
      vote_get(voteIdx, props.increaseViewCount);
    }
  }, [voteIdx]);

  React.useEffect(() => {
    if (voteModel) {
      // console.log('Loading vote:', voteIdx);
      if (!collect) {
        vote_collect();
      }
    }
  }, [voteModel]);

  if (!voteModel && isLoading) {
    return <ClLoader />;
  }

  return (
    <div>
      {props.children}
    </div>
  )
}

