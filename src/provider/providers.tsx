'use client';

import SnackbarProvider from './snackbar.provider';
import ErrDlgProvider from './err-dlg.provider';
import MuiDlgProvider from './MuiDlg.provider';
// import LoginProvider from './LoginProvider';
// import { QueryClient, QueryClientProvider } from "@tanstack/react-query";
// import { ReactQueryDevtools } from "@tanstack/react-query-devtools";
// import WsProvider from './WsProvider';
// import NotifyProvider from './NotifyProvider';

const logError = (error) => {
    // setErrorMessage(error.message);
    console.error('####################', error);
    // we can also send the error to a logging service
};

import { ThemeProvider, createTheme } from "@mui/material/styles";
import { ClColors } from "@/styles/ClColor";

const theme = createTheme({
    palette: {
        primary: {
            main: ClColors.primary,
            // dark: ClColors.lightGreen,
            contrastText: "#fff"
        },
    },
    cssVariables: {
        colorSchemeSelector: 'data-toolpad-color-scheme',
    },
    colorSchemes: { light: true, dark: false },
    typography: {
        fontFamily: " 'Noto Sans KR', sans-serif",
    },
});


export default function Providers({
    children,
}: {
    children: React.ReactNode;
}) {
    return (
        <ThemeProvider theme={theme}>
            <MuiDlgProvider>
                <SnackbarProvider>
                    <ErrDlgProvider>
                        {children}
                    </ErrDlgProvider>
                </SnackbarProvider>
            </MuiDlgProvider>
        </ThemeProvider>
    );
}