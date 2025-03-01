'use client'

import { UserContainer } from '@/components/users/UserContainer';
import { VoteContainer } from '@/components/votes/VoteContainer';
import React from 'react'

export default function UserLayout(props: Readonly<{
  children: React.ReactNode
}>) {
  const TAG = 'UserLayout:';

  return (
    <UserContainer>
      {props.children}
    </UserContainer>
  )
}

