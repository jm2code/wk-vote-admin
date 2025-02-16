

import React from 'react';
import { create } from 'zustand';
import _ from 'lodash';
import QueryParams from '@/models/params/QueryParams';
import TagService from '@/service/TagService';

//////////
type Actions = {
    setValue: (key: string, value: any) => void;
    getValue: (key: string) => any;
    reset: () => void;
    tags_list: () => Promise<string[]>;
    tags_update: (v: string[]) => Promise<void>;
}


interface State {
    tagList: string[];
    isLoading: boolean;
    changed: any;
    isChanged: boolean;
    qpResult: QueryParams;
}

const initialState: State = {
    tagList: [],
    isLoading: false,
    changed: {},
    isChanged: false,
    qpResult: undefined,
}
//////////

export const useTagList = create<State & Actions>((set, get) => ({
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
    tags_list: async () => {
        const ftag = `tags_list(),`;
        set(initialState);
        set({
            isLoading: true,
        });
        const list = await TagService.inst.tags_list();
        set({
            tagList: list,
            isLoading: false,
        });
        return list;
    },
    tags_update: async (v: string[]) => {
        const ftag = `tags_update(),`;
        set({
            isLoading: true,
        });
        const list = await TagService.inst.tags_update(v);
        set({
            tagList: list,
            isLoading: false,
        });
    },

}));
//////////