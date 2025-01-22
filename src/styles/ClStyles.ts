import { ClColors } from "./ClColor"

export const ClStyles = {
    maxContentWidth: '600px',
}

export const NextButtonStyle = {
    width: '100%',
    maxWidth: ClStyles.maxContentWidth,
    backgroundColor: ClColors.lightGreen,
    borderRadius: 0,
    boxShadow: "none",
    height: "50px",
}

export const TextFieldStyle = {
    height: "50px",
    fontSize: "0.9rem",
    backgroundColor: ClColors.textFieldBg,
    borderRadius: "12px",
}

export const MainContainer = {
    width: '100%',
    display: 'flex',
    flexDirection: 'column',
    justifyContent: 'center',
    justifyItems: 'center',
}

export const PageContainer = {
    width: '100%',
    maxWidth: ClStyles.maxContentWidth,
    display: 'flex',
    justifyContent: 'center',
    justifyItems: 'center',
}

export const BodyWrap = {
    width: '100%',
    padding: '10px'
    // maxWidth: ClStyles.maxContentWidth,
}