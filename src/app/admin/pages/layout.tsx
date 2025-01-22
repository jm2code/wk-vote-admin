
'use client';

import { ClLoader } from "@/components/spinner/ClLoader";
import { useMe } from "@/hooks/useMe";
import { Fade } from "@mui/material";
import React from "react";

// import type { Metadata } from "next";


// export const metadata: Metadata = {
//   title: "관리자",
//   description: "Clean Matching",
// };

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
    <Fade in={true}>
      <div>
        {children}
      </div>
    </Fade>
  );
}
