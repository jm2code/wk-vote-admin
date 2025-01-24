

import React from 'react';
import { create } from 'zustand';
import _ from 'lodash';

//////////
type Actions = {
    setValue: (key: string, value: any) => void;
    getValue: (key: string) => any;
    reset: () => void;
    handleNext: () => void;
    handleBack: () => void;
    handleReset: () => void;
}

interface State {
    activeStep: number;
    isClosing: boolean;
}

const initialState: State = {
    activeStep: 0,
    isClosing: false,
}
//////////

export const useStepperVote = create<State & Actions>((set, get) => ({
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
    handleNext: () => {
        const pre = get().activeStep;
        set({
            activeStep: pre + 1,
        });
    },
    handleBack: () => {
        const pre = get().activeStep;
        set({
            activeStep: pre - 1,
        });
    },
    handleReset: () => {
        set({
            activeStep: 0,
        });
    }
}));
//////////