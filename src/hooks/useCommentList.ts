

import React from 'react';
import { create } from 'zustand';
import _ from 'lodash';
import QueryParams from '@/models/params/QueryParams';
import { CommentModel } from '@/models/vote/CommentModel';
import CommentService from '@/service/CommentService';

//////////
type Actions = {
    setValue: (key: string, value: any) => void;
    getValue: (key: string) => any;
    reset: () => void;
    comment_list: (qp: QueryParams) => void;
}

interface State {
    commentList: CommentModel[];
    isLoading: boolean;
    changed: any;
    isChanged: boolean;
    qpResult: QueryParams;
}

const initialState: State = {
    commentList: [],
    isLoading: false,
    changed: {},
    isChanged: false,
    qpResult: undefined,
}
//////////

export const useCommentList = create<State & Actions>((set, get) => ({
    ...initialState,
    setValue: (key: string, value: any) => {
        get()[key] = value;
        const d = {};
        d[key] = value;
        set(d);
    },
    getValue: (key: string) => {
        return get()[key];
    },
    reset: () => {
        set(initialState);
    },
    comment_list: async (qp: QueryParams) => {
        const ftag = `comment_list(),`;
        set(initialState);
        set({
            isLoading: true,
        });
        const m = await CommentService.inst.comment_list(qp);
        set({
            commentList: m.items,
            qpResult: m.qp,
            isLoading: false,
        });
    },

}));
//////////