"use client";
//////////
import React from "react";
import ReactQuill, { Quill } from "react-quill-new";
import 'react-quill-new/dist/quill.snow.css'; // Include styles
import Delta from "quill-delta";

//////////

//////////
export default function QuillEditor() {
    //////////
    const TAG = `QuillEditor`;
    //////////
    //////////
    // const postCtx = usePost();
    const quillRef = React.useRef(null);

    function textMatcherImg(tag: string) {
        const ftag = `textMatcherImg(${tag}),`;
        console.log(ftag, '=');
        return new Delta().insert('');
        // return new Delta().insert(node.textContent);
    }

    const imageHandler = () => {
        const ftag = `${TAG}:imageHandler(),`;

        const input = document.createElement('input');
        input.setAttribute('type', 'file');
        input.setAttribute('accept', 'image/*');
        input.click();

        input.addEventListener('change', async () => {
            const file = input.files[0];
            console.log(ftag, 'file=', file);

            try {
                // const fr = new FileResource();
                // fr.resourceIdx ||= postCtx.post?.objectId || PostModel.temp_resourceIdx;
                // fr.fileClass ||= PostModel.FileClassImage;
                // fr.fileLocal = file;
                // const res = await CuFileService.inst.uploadResource(fr);
                // console.log(ftag, 'res=', res);
                // if (res.result) {
                //     const nfr = new FileResource(res.result);
                //     const imgUrl = nfr.imgPath;
                //     console.log(ftag, 'imgUrl=', imgUrl);
                //     const editor = quillRef.current.getEditor();
                //     const range = editor.getSelection();
                //     editor.insertEmbed(range.index, 'image', imgUrl);
                //     editor.setSelection(range.index + 1);
                // }
                // const res = await imageApi({ img: file });

            } catch (error) {
                console.log(error);
            }
        });
    };

    const modules = React.useMemo(
        () => ({
            toolbar: {
                container: [
                    [{ header: '1' }, { header: '2' }],
                    [{ size: [] }],
                    ['bold', 'italic', 'underline', 'strike', 'blockquote'],
                    [{ list: 'ordered' }, { list: 'bullet' }, { align: [] }],
                    // [{ 'tableUI':  true }],
                    ['link', 'image'],
                    [{ 'table': 'table' }],
                ],
                handlers: { image: imageHandler },
            },
            clipboard: {
                matchVisual: true,
                matchers: [
                    ['img', textMatcherImg],
                ]
            },
            // table: true,
            // tableUI: true,
            // table: QuillTable,
            ImageResize: {
                parchment: Quill.import('parchment')
            }

        }),
        [],
    );

    const formats = [
        'header',
        'font',
        'size',
        'bold',
        'italic',
        'underline',
        'strike',
        'blockquote',
        'list',
        'bullet',
        'align',
        'image',
    ];

    // const ReactQuill = React.useMemo(() => {
    //     return dynamic(() => {
    //         const ret = import('react-quill');
    //         console.log(TAG, 'ret=', ret);
    //         return ret;
    //     },
    //         {
    //             ssr: false
    //         })
    // }, []);
    //////////

    // console.log(TAG, 'rq=', ReactQuill);



    const handleEditorChange = (value: any) => {
        const ftag = `handleEditorChange(),`;
        // console.log(ftag, 'value=', value);
        // if (postCtx.post) {
        //     postCtx.post.content = value;
        // }
        // postCtx.checkValid();
    };

    const handlePaste = (event) => {
    }

    //////////
    return (
        <>
            <ReactQuill
                ref={quillRef}
                theme="snow"
                style={{ width: "100%", height: "100%" }}
                // modules={{ toolbar: true }} // Customize toolbar options
                value={''}
                onChange={handleEditorChange}
                modules={modules}
                formats={formats}
            />
        </>
    );
    //////////
}
//////////