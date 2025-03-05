'use client'


import { DashboardPage } from "@/components/dashboard/DashboardPage";
import { AdmLayout } from "@/components/layout/AdmLayout";
import { UnderDevelop } from "@/components/layout/UnderDevelop";
import MenuConfig from "@/config/MenuConfig";
import React from "react";

export default function Page() {

  const pageConfig = MenuConfig.Cfg.dashboard;

  return (
    <AdmLayout title={pageConfig.title}>
      <DashboardPage />
      {/* <div>
        고객사에서 직접적으로 대시보드 관련 요구 사항을 명시하지 않았음.
      </div>
      <div>
        어떤 항목을 표시할지에 대한 정의가 필요함.
      </div> */}
    </AdmLayout>
  );
}
