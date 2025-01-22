'use client'


import { AdmLayout } from "@/components/layout/AdmLayout";
import { UnderDevelop } from "@/components/layout/UnderDevelop";
import MenuConfig from "@/config/MenuConfig";
import React from "react";

export default function Page() {

  const pageConfig = MenuConfig.Cfg.system;

  return (
    <AdmLayout title={pageConfig.title}>
      <div>
        어떤 항목을 표시할지에 대한 정의가 필요함.
      </div>
      <div>
        연관 검색어 관리?
      </div>
    </AdmLayout>
  );
}
