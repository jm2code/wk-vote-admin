import React from "react";
import { MdAdd } from "react-icons/md";
import { LoadingButton } from "@mui/lab";
import { FileResource } from "@/models/base/FileResource";
import { CuFileService } from "@/service/CuFile.service";
import { useSnackbar } from "@/provider/snackbar.provider";
import { FolderModel } from "@/models/folder/FolderModel";
import FolderService from "@/service/FolderService";


export const DocAddButton = (
    props: {
        folder: FolderModel;
        onChanged: () => void;
        loading: boolean;
    }
) => {
    const TAG = 'DocAddButton:';
    const fileInputRef = React.useRef<HTMLInputElement>(null);
    const [files, set_files] = React.useState<File[]>([]);
    const sb = useSnackbar();

    const onClickFile = () => {
        if (fileInputRef && fileInputRef.current) {
            (fileInputRef.current as HTMLInputElement).click();
        }
    }

    React.useEffect(() => {
        if (files.length > 0) {
            uploadFileItem(files[0]);
        }
    }, [files]);


    const handleFileChange = (e) => {
        const ftag = `${TAG}handleFileChange(),`;

        // reset();
        if (e.target.files?.length > 0) {
            const list = [];
            for (const item of e.target.files) {
                list.push(item);
            }
            set_files(list);
        }
        // const file = e.target.files?.[0];
        // console.log(ftag, 'file=', file);
    };

    const uploadFile = async (fr: FileResource) => {
        const ftag = `uploadFile(),`;
        const res = await CuFileService.inst.uploadResource(fr);
        // console.log(ftag, 'res=', res);
        if (res?.result) {
            // console.log(ftag, 'files=', files);
            await FolderService.inst.folder_add_file(props.folder.objectId, res.result);
            const list = files.filter((f) => f !== fr.fileLocal);
            set_files(list);
            if (list.length === 0) {
                props.onChanged();
                sb('업로드를 완료 했습니다.', 'success');
            }
        }
    }

    const uploadFileItem = async (file: File) => {
        const ftag = `uploadFileItem(${file.name}),`;
        // console.log(ftag, 'files=', files);
        const reader = new FileReader();
        reader.onload = (event) => {
            // console.log(ftag, 'event=', event);
            // console.log(ftag, '=',);
            const fr = new FileResource();
            fr.fileLocal = file;
            fr.attrs.fileClass = FolderModel.ModelName;
            fr.attrs.fileName = file.name;
            fr.attrs.resourceIdx = props.folder.objectId;
            uploadFile(fr);
        };
        reader.readAsDataURL(file);
    }

    return (
        <LoadingButton
            startIcon={<MdAdd />}
            style={{
                // color: 'white',
                width: '150px',
            }}
            loading={props.loading}
            onClick={onClickFile}
        >
            {`자료 추가`}
            <input
                onChange={handleFileChange}
                multiple={true}
                ref={fileInputRef}
                type='file'
                accept="application/*"
                hidden
            />
        </LoadingButton>
    )

}