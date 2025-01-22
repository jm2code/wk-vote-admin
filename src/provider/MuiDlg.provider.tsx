'use client';
//////////
import React, { Fragment, createContext, useContext, useState } from 'react';
import { Backdrop } from '@mui/material';
//////////
interface ContextProps {
  readonly dlgContent: React.ReactNode | null;
  readonly show: (node: React.ReactNode) => void;
  readonly hide: () => void;
}

//////////
const MuiDlgContext = createContext<ContextProps>({
  dlgContent: null,
  show: (node: React.ReactNode) => null,
  hide: () => null,
});


//////////
const MuiDlgProvider = ({
  children,
}) => {
  //////////
  const TAG = 'MuiDlgProvider';
  //////////
  const [dlgContent, set_dlgContent] = React.useState<React.ReactNode | null>(null);

  const show = (node: React.ReactNode) => {
    set_dlgContent(node);
  };

  const hide = () => {
    set_dlgContent(null);
  };

  const value = {
    dlgContent,
    show,
    hide,
  };

  //////////
  return (
    <>
      <MuiDlgContext.Provider value={value}>
        {children}
      </MuiDlgContext.Provider>
      {
        dlgContent &&
        <Backdrop open={dlgContent !== null} onClick={() => {
          hide();
        }}
          sx={{ color: '#fff', zIndex: 9999, }}
        >
          <div
            onClick={(e) => {
              e.stopPropagation();
            }}
          >
            {dlgContent}
          </div>
        </Backdrop >
      }
    </>
  );
  //////////
};
//////////

export const useMuiDlg = () => {
  return useContext(MuiDlgContext);
};

//////////
export default MuiDlgProvider;
//////////

