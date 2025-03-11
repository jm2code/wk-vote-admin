

import React from 'react';
import { create } from 'zustand';
import _ from 'lodash';
import { VoteModel } from '@/models/vote/VoteModel';
import VoteService from '@/service/VoteService';
import { VoteCollect } from '@/models/vote/VoteCollect';

//////////
type Actions = {
    setValue: (key: string, value: any) => void;
    getValue: (key: string) => any;
    reset: () => void;
    setValid: (key: string) => void;
    onChanged: (key: string, value: any) => void;
    vote_create: () => Promise<any>;
    vote_get: (objectId: string, increaseViewCount?: string) => Promise<any>;
    vote_update: (changed: any) => Promise<any>;
    vote_delete: () => Promise<any>;
    vote_collect: () => Promise<any>;
}

interface State {
    voteModel: VoteModel;
    isLoading: boolean;
    changed: any;
    isChanged: boolean;
    voteValid: {
        contentType: boolean;
        joinCountLimit: boolean;
    },
    collect: VoteCollect;
    showChartTotal: boolean;
    showChartGender: boolean;
    showChartAge: boolean;
}

const initialState: State = {
    voteModel: undefined,
    isLoading: false,
    changed: {},
    isChanged: false,
    voteValid: {
        contentType: false,
        joinCountLimit: true,
    },
    collect: undefined,
    showChartTotal: false,
    showChartGender: false,
    showChartAge: false,
}
//////////

export const useVote = create<State & Actions>((set, get) => ({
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
        // console.log('reset ===');
        set(initialState);
    },
    onChanged: (key: string, value: any) => {
        const ftag = `onChanged(),`;
        const m = get().voteModel;
        if (m) {
            m.set(key, value);
            switch (key) {
                case 'contentType': {
                    set((state) => ({
                        voteValid: {
                            ...state.voteValid,
                            contentType: m.checkValid('contentType'),
                        },
                    }));
                    break;
                };
            }
            // console.log(ftag, 'm=', m);
            set({
                changed: _.clone(m.changed),
                isChanged: true,
            });
        }
    },
    setValid: (key: string) => {
        const ftag = `setValid(${key}),`;
        
        const m = get().voteModel;
        const v = m.checkValid(key);
        // console.log(ftag, 'v=', v);
        const vv = _.clone(get().voteValid);
        vv[key] = v;
        set({ voteValid: vv });
    },
    vote_create: async () => {
        const ftag = `vote_create(),`;
        try {
            const m = get().voteModel;
            if (!m) {
                return;
            }
            set({ isLoading: true });
            const res = await VoteService.inst.vote_create(m);
            if (res) {
                set({ isLoading: false });
                return res;
            }
        } catch (err) {
            console.log(ftag, 'err=', err);
        }
    },
    vote_update: async (changed: any) => {
        const ftag = `vote_update(),`;
        try {
            const m = get().voteModel;
            if (!m) {
                return;
            }
            set({ isLoading: true });
            const res = await VoteService.inst.vote_update(m.objectId, changed);
            set({ isLoading: false });
            if (res) {
                set({ voteModel: res });
                return res;
            }
        } catch (err) {
            console.log(ftag, 'err=', err);
        }
    },
    vote_get: async (objectId: string, increaseViewCount?: string) => {
        const ftag = `vote_get(),`;
        try {
            set({
                isLoading: true,
                collect: undefined,
            });
            const res = await VoteService.inst.vote_get(objectId, increaseViewCount);
            // console.log(ftag, '===');
            set({ isLoading: false });
            if (res) {
                set({
                    voteModel: res,
                });
                return res;
            }
        } catch (err) {
            console.log(ftag, 'err=', err);
        }
    },
    vote_delete: async () => {
        const ftag = `vote_delete(),`;
        try {
            const m = get().voteModel;
            if (!m) {
                return;
            }
            set({ isLoading: true });
            const res = await VoteService.inst.vote_delete(m.objectId);
            set({ isLoading: false });
            if (res) {
                set(initialState);
                return res;
            }
        } catch (err) {
            console.log(ftag, 'err=', err);
        }
    },
    vote_collect: async () => {
        const ftag = `vote_collect(),`;
        try {
            const m = get().voteModel;
            if (!m) {
                return;
            }
            // set({ isLoading: true });
            const res = await VoteService.inst.vote_collect(m.objectId);
            // console.log(ftag, { res });
            // set({ isLoading: false });
            if (res) {
                set({ collect: res });
                // console.log(ftag, { res });
                return res;
            }
        } catch (err) {
            console.log(ftag, { err });
        }
    },
}));
//////////
