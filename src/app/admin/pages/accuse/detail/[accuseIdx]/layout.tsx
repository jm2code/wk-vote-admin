'use client'

import React from 'react'
import { AccuseContainer } from '@/components/accuse/AccuseContainer';

export default function AccuseLayout(props: Readonly<{
  children: React.ReactNode
}>) {
  const TAG = 'AccuseLayout:';
  return (
    <AccuseContainer>
      {props.children}
    </AccuseContainer>
  )
}

