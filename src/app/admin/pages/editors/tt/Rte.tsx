import Immutable from 'immutable'
import classNames from 'classnames'
import { createStyles, withStyles, WithStyles, CSSProperties, CreateCSSProperties, PropsFunc } from '@mui/styles'
import { Theme } from '@mui/material/styles'
import { Paper } from '@mui/material'
import Toolbar from './Toolbar'
import React from 'react'
import { EditorState } from '@tiptap/pm/state'

export const Rte = () => {
    const [editorState, setEditorState] = React.useState()
    

    return (
        <Toolbar
            id={'mui-rte'}
            editorState={editorState}
            onClick={()=>{}}
            // controls={inlineToolbarControls}
            // customControls={customControls}
            inlineMode={true}
            isActive={true}
        />)
}