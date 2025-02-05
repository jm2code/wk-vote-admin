import { Avatar, Card, CardContent, Container, Divider, Fade, IconButton, ListItem, ListItemAvatar, Paper, Stack } from "@mui/material";
import React from "react";
import FolderService from "@/service/FolderService";

import Typography from '@mui/material/Typography';
import FolderOpenIcon from '@mui/icons-material/FolderOpen';
import FolderRounded from '@mui/icons-material/FolderRounded';
import FolderIcon from '@mui/icons-material/Folder';

import Accordion from '@mui/material/Accordion';
import AccordionActions from '@mui/material/AccordionActions';
import AccordionSummary from '@mui/material/AccordionSummary';
import AccordionDetails from '@mui/material/AccordionDetails';
import ExpandMoreIcon from '@mui/icons-material/ExpandMore';
import Button from '@mui/material/Button';

import ListSubheader from '@mui/material/ListSubheader';
import List from '@mui/material/List';
import ListItemButton from '@mui/material/ListItemButton';
import ListItemIcon from '@mui/material/ListItemIcon';
import ListItemText from '@mui/material/ListItemText';
import { FolderModel } from "@/models/folder/FolderModel";
import { MdAdd } from "react-icons/md";
import { DocAddButton } from "./DocAddButton";
import { DocFile } from "@/models/base/DocFile";
import ArticleIcon from '@mui/icons-material/Article';
import Link from "next/link";
import DownloadIcon from '@mui/icons-material/Download';
import { LoadingButton } from "@mui/lab";
import CheckCircleOutlineIcon from '@mui/icons-material/CheckCircleOutline';
import CheckCircleIcon from '@mui/icons-material/CheckCircle';
import { BiTargetLock } from "react-icons/bi";
import { DeleteConfirmDlg } from "../dialog/DeleteConfirmDlg";
import { useSnackbar } from "@/provider/snackbar.provider";


export const DocFolder = (
    props: {
        folder: FolderModel;
    }
) => {
    const TAG = 'DocFolder:';
    const [folders, set_folders] = React.useState<FolderModel[]>(props.folder.folderList);
    const [files, set_files] = React.useState<DocFile[]>(props.folder.fileList);
    const [expanded, setExpanded] = React.useState(false);
    const [checkedList, set_checkedList] = React.useState<string[]>([]);
    const [rmList, set_rmList] = React.useState<string[]>();
    const [removing, set_removing] = React.useState(false);
    const [loading, set_loading] = React.useState(false);
    const sb = useSnackbar();

    const loadFolder = async () => {
        const ftag = `${TAG}loadFolder(),`;
        try {
            set_loading(true);
            const m = await FolderService.inst.folder_get(props.folder.objectId);
            console.log(ftag, 'm=', m);
            if (m) {
                set_folders(m.folderList);
                set_files(m.fileList);
            }
            set_loading(false);
        } catch (err) {
            set_loading(false);
            console.log(ftag, 'err=', err);
        }
    }

    const onChange = (e) => {
        const ftag = `${TAG}onChange(),`;
        // console.log(ftag, 'e=', e);
        setExpanded((prevExpanded) => !prevExpanded);
        if (!expanded) {
            loadFolder();
        }
    }

    const toggleChecked = (objectId: string) => {
        const ftag = `${TAG}toggleChecked(),`;
        const list = checkedList;
        if (list.includes(objectId)) {
            const idx = list.indexOf(objectId);
            list.splice(idx, 1);
        } else {
            list.push(objectId);
        }
        set_checkedList([...list]);
    }

    const handleOnClose = async (target?: any) => {
        const ftag = `${TAG}handleOnClose(),`;
        console.log(ftag, 'target=', target);


        if (target) {
            set_removing(true);
            const res = await FolderService.inst.folder_remove_files(
                props.folder.objectId,
                rmList,
            );
            set_checkedList([]);
            await loadFolder();
            set_removing(false);
            if (res) {
                sb(`삭제 되었습니다.`, 'success');
            }
        }
        set_rmList(undefined);
    }

    return (
        <Accordion elevation={0}
            expanded={expanded}
            onChange={onChange}
        >
            <AccordionSummary
                expandIcon={<ExpandMoreIcon />}
            >
                <Stack direction="row" spacing={1}>
                    {expanded ? <FolderOpenIcon /> : <FolderIcon />}
                    {/* <FolderOpenIcon /> */}
                    <Typography component="span">
                        {props.folder.attrs.name}
                    </Typography>
                </Stack>
            </AccordionSummary>
            <AccordionDetails>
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
                <List dense>
                    {
                        files.map((file, index) => {
                            return (
                                <ListItem
                                    key={file.attrs.fileId}
                                    secondaryAction={
                                        <Link href={file?.fileUrl}>
                                            <IconButton
                                                onClick={(event) => {
                                                    event.stopPropagation();
                                                }}
                                            >
                                                <DownloadIcon />
                                            </IconButton>
                                        </Link>
                                    }
                                >
                                    <Button
                                        onClick={() => {
                                            toggleChecked(file.attrs.fileId);
                                        }}
                                    >
                                        <ListItemIcon>
                                            {
                                                checkedList.includes(file.attrs.fileId)
                                                    ? <CheckCircleIcon />
                                                    : <ArticleIcon />
                                            }
                                        </ListItemIcon>
                                        <ListItemText
                                            style={{
                                                display: 'flex',
                                                flexDirection: 'column',
                                                justifyContent: 'flex-start',
                                                alignItems: 'flex-start',
                                            }}
                                            primary={file.attrs.fileName}
                                            secondary={`${file.getColumnValue('createdDate')} ${file.getColumnValue('creatorName')}`} />
                                    </Button>
                                </ListItem>
                            )
                        })
                    }
                </List>
                <AccordionActions>
                    {
                        checkedList.length > 0 &&
                        <LoadingButton
                            color="warning"
                            onClick={() => {
                                set_rmList(checkedList);
                            }}
                            loading={removing}
                        >
                            {checkedList.length}개 자료 삭제
                        </LoadingButton>
                    }
                    {
                        files.length > 0 && checkedList.length === 0 &&
                        <LoadingButton
                            color="warning"
                            loading={removing}
                            onClick={() => {
                                set_rmList(files.map((f) => f.attrs.fileId));
                            }}
                        >
                            {files.length}개 자료 모두 삭제
                        </LoadingButton>

                    }
                    <DocAddButton
                        folder={props.folder}
                        onChanged={loadFolder}
                        loading={loading}
                    ></DocAddButton>
                </AccordionActions>
            </AccordionDetails>
            <DeleteConfirmDlg
                target={rmList}
                handleClose={handleOnClose}
                title='자료 삭제 확인'
                message={`${rmList?.length || 0}개의 자료를 삭제하시겠습니까?`}
            ></DeleteConfirmDlg>
        </Accordion>
    )
}