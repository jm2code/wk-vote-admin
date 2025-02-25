'use client'


import { AdmLayout } from "@/components/layout/AdmLayout";
import { UnderDevelop } from "@/components/layout/UnderDevelop";
import { UserListPage } from "@/components/users/UserListPage";
import MenuConfig from "@/config/MenuConfig";
import { Button } from "@mui/material";
import React from "react";
import ArrowRightIcon from '@mui/icons-material/ArrowRight';
import Link from "next/link";
import { usePathname } from "next/navigation";

export default function Page() {

  const pageConfig = MenuConfig.Cfg.users;
  const pathname = usePathname();

  return (
    <>
      <AdmLayout title={pageConfig.title}>
        <UserListPage />
      </AdmLayout >
      <footer style={{
        position: 'fixed', right: 100, bottom: 150,
      }}>
        <Link href={`${pathname}/tester`}>
          <Button>
            Test User Creation
            <ArrowRightIcon />
          </Button>
        </Link>
      </footer>
    </>
  );
}
