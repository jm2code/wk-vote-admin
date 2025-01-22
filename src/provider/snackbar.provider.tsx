import { Alert, Backdrop, Slide, Snackbar } from '@mui/material';
import type { AlertColor, SlideProps } from '@mui/material';
import React, { createContext, useContext, useState } from 'react';

type ShowSnackbarHandler = (message: string, severity: AlertColor) => void;

// function SlideTransition(props: SlideProps) {
//   return <Slide {...props} direction="up" />;
// }

const SnackbarContext = createContext<ShowSnackbarHandler>(() => {
  console.error('Component is not wrapped with a SnackbarProvider.');
});

/////
const SnackbarProvider: React.FC<{ children: React.ReactNode }> = ({
  children,
}) => {
  /////
  // const [initiated, set_initiated] = useState(false);
  const [open, setOpen] = useState(false);
  const [message, setMessage] = useState('');
  const [severity, setSeverity] = useState<AlertColor>('success');
  /////

  //////////
  // React.useEffect(() => {
  //   // Logic to determine showing toast
  //   setOpen(false);
  //   setMessage('');
  //   set_initiated(true);
  // }, []);

  const handleClose = (
    _event: React.SyntheticEvent | Event,
    reason?: string
  ) => {
    if (reason === 'clickaway') {
      return;
    }
    setOpen(false);
  };
  const showSnackbar: ShowSnackbarHandler = (message, severity) => {
    setMessage(message);
    setSeverity(severity);
    setOpen(true);
  };
  return (
    <>
      {
        open &&
        <Backdrop open={open} onClick={handleClose}
          sx={{ color: '#fff', zIndex: 9999 }}
        >
          <Snackbar
            open={open}
            autoHideDuration={1500}
            onClose={handleClose}
            anchorOrigin={{ vertical: 'bottom', horizontal: 'center' }}
            sx={{ minWidth: '50vw' }}
          >
            <Alert onClose={handleClose} severity={severity}
              sx={{ width: '100%' }}>
              {message}
            </Alert>
          </Snackbar>
        </Backdrop>
      }
      <SnackbarContext.Provider value={showSnackbar}>
        {children}
      </SnackbarContext.Provider>
    </>
  );
};



export const useSnackbar = () => {
  return useContext(SnackbarContext);
};

export default SnackbarProvider;
