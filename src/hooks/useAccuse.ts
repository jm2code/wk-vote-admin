

import React from 'react';
import { create } from 'zustand';
import _ from 'lodash';
import { AccuseModel } from '@/models/accuse/AccuseModel';
import AccuseService from '@/service/AccuseService';

//////////
type Actions = {
    setValue: (key: string, value: any) => void;
    getValue: (key: string) => any;
    reset: () => void;
    onChanged: (key: string, value: any) => void;
    accuse_get: (objectId: string) => Promise<any>;
    accuse_status: (status: string) => Promise<any>;
}

interface State {
    accuseModel: AccuseModel;
    isLoading: boolean;
    changed: any;
    isChanged: boolean;
}

const initialState: State = {
    accuseModel: undefined,
    isLoading: false,
    changed: {},
    isChanged: false,
}
//////////

export const useAccuse = create<State & Actions>((set, get) => ({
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
    onChanged: (key: string, value: any) => {
        const ftag = `onChanged(),`;
        const m = get().accuseModel;
        if (m) {
            m.set(key, value);
            set({
                changed: _.clone(m.changed),
                isChanged: true,
            });
        }
    },
    accuse_get: async (objectId: string) => {
        const ftag = `accuse_get(${objectId}),`;
        try {
            set({ isLoading: true });
            const res = await AccuseService.inst.accuse_get(objectId);
            console.log(ftag, { res });
            set({ isLoading: false });
            if (res) {
                set({
                    accuseModel: res,
                });
                return res;
            }
        } catch (err) {
            console.log(ftag, 'err=', err);
        }
    },
    accuse_status: async (status: string) => {
        const ftag = `accuse_status(),`;
        try {
            const m = get().accuseModel;
            if (!m) {
                console.log(ftag, 'no accuseModel');
                return;
            }
            set({ isLoading: true });
            const res = await AccuseService.inst.accuse_status(m.objectId, status);
            set({ isLoading: false });
            if (res) {
                set({
                    accuseModel: res,
                });
                return res;
            }
        } catch (err) {
            console.log(ftag, 'err=', err);
        }
    },

}));
//////////
