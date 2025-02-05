'use client'

import { ClLoader } from "@/components/spinner/ClLoader";

import { Avatar, Card, CardContent, Container, Divider, Fade, ListItem, ListItemAvatar, Paper, Stack } from "@mui/material";
import { usePathname, useRouter } from "next/navigation";
import React from "react";
import FolderService from "@/service/FolderService";

import { FolderModel } from "@/models/folder/FolderModel";
import { DocFolder } from "../folder/DocFolder";

export const DocumentsList = () => {
  const TAG = 'DocumentsList:';

  //////////
  // const {
  //   siteModel,
  // } = useSite();


  // const router = useRouter();
  // const pathname = usePathname();

  // const columns = TableConfig.Documents;
  // const datClass = 'documents';

  const [folders, set_folders] = React.useState<FolderModel[]>([]);

  React.useEffect(() => {
    loadFolder();
  }, []);

  const loadFolder = async () => {
    const ftag = `${TAG}loadFolder(),`;
    try {
      const m = await FolderService.inst.folder_get('SystemFolder');
      console.log(ftag, 'm=', m);
      if (m) {
        set_folders(m.folderList);
      }
    } catch (err) {
      console.log(ftag, 'err=', err);
    }
  }


  const renderBody = () => {


    // if (datList.length === 0) {
    //   return <ListEmpty isLoading={isLoading} />
    // }
    // console.log(TAG, 'columns=', columns);

    return (
      <div>
        {
          folders.map((folder, index) => {
            return (
              <DocFolder
                key={folder.objectId}
                folder={folder}
              ></DocFolder>
            )
          })
        }
      </div>
    );
  }

  return (
    <Container maxWidth="md">
      <Stack spacing={2}>
        {/* <ToolBox /> */}
        {renderBody()}
      </Stack>
    </Container>
  )
}
