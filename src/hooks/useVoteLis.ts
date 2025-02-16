

import React from 'react';
import { create } from 'zustand';
import _ from 'lodash';
import QueryParams from '@/models/params/QueryParams';
import { VoteModel } from '@/models/vote/VoteModel';
import VoteService from '@/service/VoteService';

//////////
type Actions = {
    setValue: (key: string, value: any) => void;
    getValue: (key: string) => any;
    reset: () => void;
    vote_list: (qp: QueryParams) => void;
}

interface State {
    voteList: VoteModel[];
    isLoading: boolean;
    changed: any;
    isChanged: boolean;
    qpResult: QueryParams;
}

const initialState: State = {
    voteList: [],
    isLoading: false,
    changed: {},
    isChanged: false,
    qpResult: undefined,
}
//////////

export const useVoteList = create<State & Actions>((set, get) => ({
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
    vote_list: async (qp: QueryParams) => {
        const ftag = `vote_list(),`;
        set(initialState);
        set({
            isLoading: true,
        });
        const m = await VoteService.inst.vote_list(qp);
        set({
            voteList: m.items,
            qpResult: m.qp,
            isLoading: false,
        });
    },

}));
//////////