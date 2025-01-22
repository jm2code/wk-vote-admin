import type { NextPage } from "next";
import { Fade } from "@mui/material";
import { ClSpinner } from "../spinner/ClSpinner";

const PrimaryBtn = (
  props: {
    title: string;
    semantic?: 'primary' | 'danger' | 'info';
    outline?: boolean;
    disabled?: boolean;
    icon?: React.ReactNode;
    isLoading?: boolean;
    font?: string;
    onClick?: () => void;
    styleClass?: string;
    size?: 'sm' | 'md' | 'lg';
  }
) => {
  const semantic = props.semantic || 'primary';
  const font = props.font || 'font-headings-headling-2';
  const size = props.size || 'md';

  const getBgColor = () => {
    if (props.outline) {
      switch (semantic) {
        case 'primary':
          return 'bg-white hover:bg-blue-50';
        case 'danger':
          return 'bg-white hover:bg-red-50';
        case 'info':
          return 'white';
      }
    }
    if (props.disabled) {
      return 'bg-gray-400';
    }
    switch (semantic) {
      case 'primary':
        return 'bg-primary hover:bg-royalblue';
      case 'danger':
        return 'bg-error hover:bg-danger';
      case 'info':
        return 'bg-button-colors-dark-sky';
    }
  }

  const getBorder = () => {
    if (props.outline) {
      if (props.disabled) {
        return 'border-2 border-bg-gray-500';
      }

      switch (semantic) {
        case 'primary':
          return 'border-2 border-primary';
        case 'danger':
          return 'border-2 border-error';
        case 'info':
          return 'white';
      }
    }
    switch (semantic) {
      case 'primary':
        return 'border-none';
      case 'danger':
        return 'border-none';
      case 'info':
        return 'border-none';
    }
  }


  const getTextColor = () => {
    if (props.outline) {
      if (props.disabled) {
        return 'text-gray-500';
      }

      switch (semantic) {
        case 'primary':
          return 'text-primary';
        case 'danger':
          return 'text-danger';
        case 'info':
          return 'white';
      }
    }
    switch (semantic) {
      case 'primary':
        return 'text-white';
      case 'danger':
        return 'text-white';
      case 'info':
        return 'text-white';
    }
    return 'text-white';
  }

  const getPadding = () => {
    switch (size) {
      case 'sm':
        return 'py-1 px-3';
      case 'md':
        return 'py-2 px-7';
      case 'lg':
        return 'py-3.5 px-7';
    }
  }

  const transit = `transition-all duration-300 hover:ease-in`;

  return (
    <button
      className={`${transit} inline-block ${props.styleClass} cursor-pointer ${getBorder()} ${getPadding()} ${getBgColor()} rounded-md overflow-hidden flex flex-row items-center justify-center  sm:py-2.5 sm:px-4 sm:box-border mq420small:py-2.5 mq420small:px-4 mq420small:box-border`}
      onClick={() => {
        if (props.onClick) {
          props.onClick();
        }
      }}
    >
      {
        props.isLoading ? (
          <ClSpinner
            color={props.outline ? 'primary' : 'white'}
          ></ClSpinner>
        ) : (
          <>
            {
              props.icon && (
                <div className="mr-1">
                  {props.icon}
                </div>
              )
            }
            <div className={`relative text-base leading-[24px] ${font} ${getTextColor()} text-center sm:text-smi xm:text-smi`}>
              {props.title}
            </div>
          </>
        )
      }
    </button>
  );
};

export default PrimaryBtn;
