

import React from 'react';
import { create } from 'zustand';
import _ from 'lodash';

//////////
type Actions = {
    setValue: (key: string, value: any) => void;
    getValue: (key: string) => any;
    reset: () => void;
    handleDrawerClose: () => void;
    handleDrawerTransitionEnd: () => void;
    handleDrawerToggle: () => void;
}

interface State {
    mobileOpen: boolean;
    isClosing: boolean;
}

const initialState: State = {
    mobileOpen: false,
    isClosing: false,
}
//////////

export const useDrawer = create<State & Actions>((set, get) => ({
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