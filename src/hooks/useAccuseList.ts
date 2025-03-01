

import React from 'react';
import { create } from 'zustand';
import _ from 'lodash';
import QueryParams from '@/models/params/QueryParams';
import { AccuseModel } from '@/models/accuse/AccuseModel';
import AccuseService from '@/service/AccuseService';

//////////
type Actions = {
    setValue: (key: string, value: any) => void;
    getValue: (key: string) => any;
    reset: () => void;
    accuse_list: (qp: QueryParams) => void;
}

interface State {
    accuseList: AccuseModel[];
    isLoading: boolean;
    changed: any;
    isChanged: boolean;
    qpResult: QueryParams;
}

const initialState: State = {
    accuseList: [],
    isLoading: false,
    changed: {},
    isChanged: false,
    qpResult: undefined,
}
//////////

export const useAccuseList = create<State & Actions>((set, get) => ({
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
    accuse_list: async (qp: QueryParams) => {
        const ftag = `accuse_list(),`;
        set(initialState);
        set({
            isLoading: true,
        });
        const m = await AccuseService.inst.accuse_list(qp);
        set({
            accuseList: m.items,
            qpResult: m.qp,
            isLoading: false,
        });
    },

}));
//////////