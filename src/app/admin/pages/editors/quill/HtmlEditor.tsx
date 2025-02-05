'use client';

import React, { useMemo, useRef, useState } from 'react';
import ReactQuill, { Quill } from 'react-quill';
import QuillNoSSRWrapper from './QuillNoSSRWrapper';


// Quill.register('modules/imageActions', ImageActions);
// Quill.register('modules/imageFormats', ImageFormats);

const HtmlEditor = () => {
  const [value, setValue] = useState('');
  const quillInstance = useRef<ReactQuill>(null);


  const modules = useMemo(
    () => ({
      keyboard: { bindings: { tab: false } },
      imageActions: {},
      imageFormats: {},

      toolbar: {
        // container: toolbarOptions,
        handlers: {
        //   image: imageHandler,
        },
      },
    }),
    [],
  );

  return (
    <QuillNoSSRWrapper
      forwardedRef={quillInstance}
      value={value}
      onChange={setValue}
      modules={modules}
    //   formats={formats}
      theme="snow"
    />
  );
};

export default HtmlEditor;