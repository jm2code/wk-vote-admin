'use client';


import { AdmLayout } from "@/components/layout/AdmLayout";
import { ClLoader } from "@/components/spinner/ClLoader";
import ScrollToTop from "@/components/ui/ScrollToTop";
import MenuConfig from "@/config/MenuConfig";
import { Box, Container, Fade, Tab, Tabs } from "@mui/material";
import { useParams, usePathname, useRouter } from "next/navigation";
import React, { useState, ReactNode, Suspense } from "react";

//////////
export const TabLayout = ({ children }) => {
  //////////
  const TAG = `TabLayout:`;
  //////////

  const pn = usePathname();
  const router = useRouter();

  const items = [
    MenuConfig.Cfg.system.children.searchWords,
    MenuConfig.Cfg.system.children.mt_email_login,
  ];

  const prefix = `${MenuConfig.Cfg.system.path}`;

  const findKey = () => {
    for (const item of items) {
      if (pn.startsWith(`${prefix}/${item.key}`)) {
        return item.key;
      }
    }
  }


  const handleChange = (event: React.SyntheticEvent, newValue: string) => {
    const ftag = `handleChange(${newValue}),`;
    const href = `${prefix}/${newValue}`;
    console.log(ftag, 'href=', href);
    router.replace(href);
    // setValue(newValue);
  };


  const renderTabs = () => {
    return (
      <>
        <Box>
          <Tabs onChange={handleChange} value={findKey()}
            scrollButtons="auto"
            variant="scrollable"
            TabIndicatorProps={{
              sx: {
                // bgcolor: "orange",
                height: "4px"
              }
            }}
          >
            {
              items.map((item) => {
                return (
                  <Tab
                    key={item.key}
                    label={item.title} value={`${item.key}`}
                  />
                );
              })
            }
          </Tabs>
        </Box>
      </>
    )
  }
  //////////

  return (
    <>
      <ScrollToTop />
      <AdmLayout title={`${MenuConfig.Cfg.system.title}`}>
        <Container maxWidth="xl">
          {renderTabs()}
          {
            <Fade in={true}>
              <Container style={{
                padding: '2vw',
              }}>
                {children}
              </Container>
            </Fade>
          }
        </Container>
      </AdmLayout>
    </>
  );
  //////////
}
//////////
