

import React from 'react';
import { create } from 'zustand';
import _ from 'lodash';
import { VoteModel } from '@/models/vote/VoteModel';

//////////
type Actions = {
    setValue: (key: string, value: any) => void;
    getValue: (key: string) => any;
    reset: () => void;
    onChanged: (key: string, value: any) => void;
    handleDrawerClose: () => void;
    handleDrawerTransitionEnd: () => void;
    handleDrawerToggle: () => void;
}

interface State {
    voteModel: VoteModel;
    isLoading: boolean;
    changed: any;
    isChanged: boolean;
    mobileOpen: boolean;
    isClosing: boolean;
}

const initialState: State = {
    voteModel: undefined,
    isLoading: false,
    changed: {},
    isChanged: false,
    mobileOpen: false,
    isClosing: false,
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
        set(initialState);
    },
    onChanged: (key: string, value: any) => {
        const ftag = `onChanged(),`;
        const m = get().voteModel;
        if (m) {
            m.set(key, value);
            // console.log(ftag, 'm=', m);
            set({
                changed: _.clone(m.changed),
                isChanged: true,
            });
        }
    },
    handleDrawerClose: () => {
        set({
            isClosing: true,
            mobileOpen: false
        });
    },
    handleDrawerTransitionEnd: () => {
        set({
            isClosing: false,
        })
    },
    handleDrawerToggle: () => {
        if (!get().isClosing) {
            set({
                mobileOpen: !get().mobileOpen
            });
        }
    }
}));
//////////