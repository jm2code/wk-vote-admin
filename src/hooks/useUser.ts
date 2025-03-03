

import React from 'react';
import { create } from 'zustand';
import _ from 'lodash';
import { IUser, UserModel } from '@/models/users/UserModel';
import UserService from '@/service/UserService';

//////////
type Actions = {
    setValue: (key: string, value: any) => void;
    getValue: (key: string) => any;
    reset: () => void;
    user_get: (objectId: string) => void;
    user_detail: (objectId: string) => void;
    onChanged: (key: string, value: any) => void;
    user_create: (attrs: IUser) => Promise<UserModel>;
    user_update: (attrs: IUser) => Promise<UserModel>;
    user_delete: (objectId: string) => any;
}

interface State {
    userModel: UserModel;
    isLoading: boolean;
    changed: any;
    isChanged: boolean;
}

const initialState: State = {
    userModel: undefined,
    isLoading: false,
    changed: {},
    isChanged: false,
}
//////////

export const useUser = create<State & Actions>((set, get) => ({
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
    user_get: async (objectId: string) => {
        const ftag = `user_get(),`;
        set(initialState);
        set({
            isLoading: true,
        });
        const m = await UserService.inst.user_get(objectId);
        // console.log(ftag, 'm=', m);
        set({
            userModel: m,
            isLoading: false,
        });
    },
    user_detail: async (objectId: string) => {
        const ftag = `user_detail(),`;
        set(initialState);
        set({
            isLoading: true,
        });
        const m = await UserService.inst.user_detail(objectId);
        console.log(ftag, 'm=', m);
        set({
            userModel: m,
            isLoading: false,
        });
    },
    onChanged: (key: string, value: any) => {
        const ftag = `onChanged(),`;
        const m = get().userModel;
        if (m) {
            m.set(key, value);
            // console.log(ftag, 'm=', m);
            set({
                changed: _.clone(m.changed),
                isChanged: true,
            });
        }
    },
    user_create: async (attrs: IUser) => {
        const ftag = `user_create(),`;
        set({
            isLoading: true,
        });
        const m = await UserService.inst.user_create(attrs);
        if (m) {
            set({
                userModel: m,
            });
        }
        set({
            isLoading: false,
        });
        return m;
    },
    user_update: async (attrs: IUser) => {
        const ftag = `user_create(),`;
        set({
            isLoading: true,
        });
        attrs.objectId ||= get().userModel.objectId;
        const m = await UserService.inst.user_update(attrs);
        set({
            userModel: m,
            isLoading: false,
        });
        return m;
    },
    user_delete: async (objectId: string) => {
        const ftag = `user_delete(),`;
        set({
            isLoading: true,
        });
        const m = await UserService.inst.user_delete(objectId);
        set({
            // userModel: m,
            isLoading: false,
        });
        return m;
    },
}));
//////////
