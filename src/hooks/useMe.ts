

import React from 'react';
import { create } from 'zustand';
import _ from 'lodash';
import { UserModel } from '@/models/users/UserModel';
import AuthService from '@/service/AuthService';
import UserService from '@/service/UserService';

//////////
type Actions = {
    setValue: (key: string, value: any) => void;
    getValue: (key: string) => any;
    reset: () => void;
    sign_in: (userId: string, passwd: string) => Promise<any>;
    sign_up: (user: UserModel) => Promise<any>;
    sign_out: () => Promise<any>;
    loadMe: () => Promise<any>;
    user_withdraw: () => Promise<any>;
}

interface State {
    me: UserModel;
    isLoading: boolean;
    backUrl?: string;
    loginSt: 'start' | 'ing' | 'done' | 'none';
}

const initialState: State = {
    me: undefined,
    isLoading: false,
    backUrl: undefined,
    loginSt: 'none',
}
//////////

export const useMe = create<State & Actions>((set, get) => ({
    ...initialState,
    setValue: (key: string, value: any) => {
        // console.log('~~~~~~~~~~~~~~~~~', {
        //     key, value,
        // });
        get()[key] = value;
        const d = {};
        d[key] = value;
        set(d);
    },
    getValue: (key: string) => {
        return get()[key];
    },
    reset: () => {
        // console.log('~~~~~~~~~~~~~~~~~');
        set(initialState);
    },
    sign_in: async (userId: string, passwd: string) => {
        const ftag = `sign_in(),`;
        try {
            set({ isLoading: true });
            const res = await AuthService.inst.sign_in(userId, passwd);
            set({
                me: AuthService.inst.me,
                isLoading: false,
            });
            return res;
        } catch (err) {
            set({ isLoading: false });
            console.log(ftag, "err: ", err);
        }
    },
    sign_up: async (user: UserModel) => {
        const ftag = `sign_up(),`;
        try {
            set({ isLoading: true });
            const res = await AuthService.inst.sign_up(user.attrs);
            if (res) {
                set({
                    me: AuthService.inst.me,
                });
            }
            set({ isLoading: false });
            return res;
        } catch (err) {
            set({ isLoading: false });
            console.log(ftag, "err: ", err);
        }
    },
    sign_out: async () => {
        const ftag = `sign_out(),`;
        try {
            // console.log(ftag, '.....');
            set({ isLoading: true });
            await AuthService.inst.sign_out();
            set({
                me: undefined,
                isLoading: false,
            });
        } catch (err) {
            set({ isLoading: false });
            console.log(ftag, "err: ", err);
        }
    },
    loadMe: async () => {
        const ftag = `loadMe(),`;
        try {
            set({ isLoading: true });
            await AuthService.inst.reqMeIfNeed();
            set({
                me: AuthService.inst.me,
                isLoading: false,
            });
        } catch (err) {
            set({ isLoading: false });
            console.log(ftag, "err: ", err);
        }
    },
    user_withdraw: async () => {
        const ftag = `user_withdraw(),`;
        try {
            set({ isLoading: true });
            await UserService.inst.user_withdraw();
            await AuthService.inst.sign_out();
            set({
                me: undefined,
                isLoading: false,
            });
        } catch (err) {
            set({ isLoading: false });
            console.log(ftag, "err: ", err);
        }
    },
}));
//////////
