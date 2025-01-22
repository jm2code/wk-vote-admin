

import React from 'react';
import { create } from 'zustand';
import _ from 'lodash';
import { IUser, UserModel } from '@/models/users/UserModel';
import UserService from '@/service/UserService';
import QueryParams from '@/models/params/QueryParams';

//////////
type Actions = {
    setValue: (key: string, value: any) => void;
    getValue: (key: string) => any;
    reset: () => void;
    user_list: (qp: QueryParams) => void;
}

interface State {
    userList: UserModel[];
    isLoading: boolean;
    changed: any;
    isChanged: boolean;
    qpResult: QueryParams;
}

const initialState: State = {
    userList: [],
    isLoading: false,
    changed: {},
    isChanged: false,
    qpResult: undefined,
}
//////////

export const useUserList = create<State & Actions>((set, get) => ({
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
    user_list: async (qp: QueryParams) => {
        const ftag = `user_list(),`;
        set(initialState);
        set({
            isLoading: true,
        });
        const m = await UserService.inst.user_list(qp);
        set({
            userList: m.items,
            qpResult: m.qp,
            isLoading: false,
        });
    },

}));
//////////