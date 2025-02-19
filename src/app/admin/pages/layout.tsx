
'use client';

import { ClLoader } from "@/components/spinner/ClLoader";
import { useMe } from "@/hooks/useMe";
import { Fade } from "@mui/material";
import React from "react";


import { HTML5Backend } from 'react-dnd-html5-backend';
import { DndProvider } from 'react-dnd';

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {

  const {
    isLoading,
    sign_out,
    loadMe,
    me,
  } = useMe();


  React.useEffect(() => {
    if (!me) {
      loadMe();
    }
  }, []);

  if (!me) {
    return <ClLoader />
  }

  return (
    <DndProvider backend={HTML5Backend}>
      <Fade in={true}>
        <div>
          {children}
        </div>
      </Fade>
    </DndProvider>
  );
}
