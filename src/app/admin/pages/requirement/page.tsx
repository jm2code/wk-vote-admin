'use client'


import { DocumentsList } from "@/components/documents/DocumentsList";
import { AdmLayout } from "@/components/layout/AdmLayout";
import { UnderDevelop } from "@/components/layout/UnderDevelop";
import MenuConfig from "@/config/MenuConfig";
import React from "react";

export default function Page() {

  const pageConfig = MenuConfig.Cfg.requirement;

  return (
    <AdmLayout title={pageConfig.title}>
      <DocumentsList />
    </AdmLayout>
  );
}
