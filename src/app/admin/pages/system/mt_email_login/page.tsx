"use client";

//////////
import type { Metadata, NextPage } from "next";
import React from "react";
import { Paper, Stack } from "@mui/material";
import PrimaryBtn from "@/components/button/PrimaryBtn";
import { useSnackbar } from "@/provider/snackbar.provider";
import ApiService from "@/service/api.service";
import ListEmpty from "@/components/layout/ListEmpty";
import { LoadingButton } from "@mui/lab";
//////////

interface ITemplateEmailAuth {
  title?: string;
  template?: string;
  senderEmail?: string;
}

//////////
export default function Page() {
  //////////
  const TAG = `Page:`;
  //////////

  const [isLoading, set_isLoading] = React.useState(false);
  const [data, set_data] = React.useState<ITemplateEmailAuth>({
    title: '',
    template: '',
    senderEmail: '',
  });
  const sb = useSnackbar();

  // const { data: session } = useSession()

  // const [formData, setFormData] = React.useState({ userId: "", passwd: "" });
  // const [error, setError] = React.useState({ userId: "", passwd: "" });
  // const router = useRouter();

  // console.log(TAG, 'session=', session);

  //////////
  React.useEffect(() => {
    onResume();
  }, []);

  const onResume = async () => {
    const ftag = `${TAG}.onResume(),`;
    try {
      console.log(ftag, '=',);
      await loadItems();
    } catch (err) {
      console.log(ftag, 'err=', err);
    }
  };

  const loadItems =
    async () => {
      const ftag = `${TAG}.loadItems(),`;
      try {
        set_isLoading(true);
        const res = await ApiService.inst.reqSysCmd('sys_conf_get', {
          key: 'mail_template_email_auth',
        });
        set_isLoading(false);
        console.log(ftag, 'res=', res);
        if (res?.error) {
          sb(res.error.message, 'error');
          return;
        }
        if (res?.result?.data) {
          set_data(res.result.data);
        }
      } catch (err) {
        console.log(ftag, 'err=', err);
        set_isLoading(false);
      }
    };

  const onClickSubmit = async () => {
    const ftag = `${TAG},onClickSubmit(),`;
    try {
      const ve = validErr();
      if (ve) {
        sb(ve, 'error');
        return;
      }
      if (isLoading) {
        return;
      }
      set_isLoading(true);
      const res = await ApiService.inst.reqSysCmd('sys_conf_update', {
        key: 'mail_template_email_auth',
        data: data
      });
      set_isLoading(false);
      console.log(ftag, 'res=', res);
      if (res?.error) {
        sb(res.error.message, 'error');
        return;
      }
      if (res?.result) {
        sb('템플릿이 저장되었습니다.', 'success');
      }
    } catch (err) {
      console.error(ftag, 'err=', err);
      set_isLoading(false);
    }
  }

  const validErr = () => {
    // console.log(TAG, 'title=', title, `[${title}]`);

    if (data.title.length < 1) {
      return '제목을 입력하세요';
    }
    if (data.senderEmail.length < 1) {
      return '발송자 메일 주소를 입력하세요';
    }
    if (data.template.length < 1) {
      return 'HTML 템블릿을 작성하세요';
    }
  }

  const renderToolBox =
    () => {
      const ftag = `${TAG}:renderToolBox(),`;
      // console.log(ftag, 'searchWord=', searchWord);

      return (
        <>
          <Paper elevation={0} variant="outlined" className="p-4">
            <div className="flex flex-col md:flex-row gap-5 items-center justify-between">
              <Stack direction="row" spacing={2}>
              </Stack>
              <LoadingButton
                variant="contained"
                loading={isLoading}
                disabled={validErr() !== undefined}
                style={{
                  width: '150px',
                }}
                onClick={onClickSubmit}
              >
                저장
              </LoadingButton>

            </div>
          </Paper>
        </>
      )
    }

  const renderForm = () => {
    return (
      <>
        <Paper elevation={3} className="p-4">
          <div className="flex flex-col gap-3 self-stretch w-full text-sm">
            <div className="flex flex-row items-center justify-between">
              <div className="w-[6rem]">
                메일 제목 :
              </div>
              <input type="text"
                maxLength={128}
                value={data.title}
                onChange={(e) => {
                  const ftag = `${TAG}:onChange(),`;
                  set_data({ ...data, title: e.target.value });
                }}
                placeholder={'메일 제목을 입력하세요'}
                className="self-stretch block w-full p-2 text-gray-900 border border-gray-300 bg-gray-0 text-sm ">
              </input>

            </div>

            <div className="flex flex-row items-center justify-between">
              <div className="w-[6rem]">
                메일 발송자 :
              </div>
              <input type="text"
                maxLength={128}
                value={data.senderEmail}
                onChange={(e) => {
                  const ftag = `${TAG}:onChange(),`;
                  set_data({ ...data, senderEmail: e.target.value });
                }}
                placeholder={'발송자 메일 주소를 입력하세요'}
                className="self-stretch block w-full p-2 text-gray-900 border border-gray-300 bg-gray-0 text-sm ">
              </input>

            </div>

            <div className="flex flex-col gap-5 py-4">
              <textarea id="message" rows={40}
                className="self-stretch block w-full p-2 text-gray-900 border border-gray-300 bg-gray-0 text-sm"
                placeholder={'HTML 템플릿을 작성하세요'}
                value={data.template}
                onChange={(e) => {
                  const ftag = `${TAG}:onChange(),`;
                  set_data({ ...data, template: e.target.value });
                }}
              ></textarea>
              <div className="text-gray-400 text-[.7rem]">
                {`#{cbUrl}: Login Link Url`}
              </div>
            </div>

          </div>
        </Paper>
      </>
    )

  }

  //////////
  return (
    <div className="flex flex-col gap-1 min-w-[500px]">
      {renderToolBox()}
      {
        renderForm()
      }
    </div >
  );
  //////////
};
//////////
