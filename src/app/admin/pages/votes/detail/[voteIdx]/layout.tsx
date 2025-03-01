'use client'

import { VoteContainer } from '@/components/votes/VoteContainer';
import React from 'react'

export default function VoteLayout(props: Readonly<{
  children: React.ReactNode
}>) {
  const TAG = 'VoteLayout:';

  return (
    <VoteContainer>
      {props.children}
    </VoteContainer>
  )
}

