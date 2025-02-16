'use client';

import { TabLayout } from "./TabLayout";


export default function Layout({ children }) {
  return (
    <>
      <TabLayout>
        {children}
      </TabLayout>
    </>
  );
}
