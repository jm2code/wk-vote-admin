'use client'


import { AccuseListPage } from "@/components/accuse/AccuseListPage";
import { AdmLayout } from "@/components/layout/AdmLayout";
import { UnderDevelop } from "@/components/layout/UnderDevelop";
import MenuConfig from "@/config/MenuConfig";
import React from "react";

export default function Page() {

  const pageConfig = MenuConfig.Cfg.accuse;

  return (
    <AdmLayout title={pageConfig.title}>
      <AccuseListPage />
    </AdmLayout>
  );
}
