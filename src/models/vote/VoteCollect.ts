
import _ from 'lodash';
import { AgeGroupKeys, AgeGroupNames } from './IAgeGroup';

export interface IBarData {
    label: string;
    left: number;
    right: number;
    total: number;
    isMax: boolean;
}

export class VoteCollect {


    opt1: any;
    opt2: any;

    total = {
        opt1: 0,
        opt2: 0,
    };

    ag = {
        opt1: {},
        opt2: {},
    };

    gender = {
        opt1: {
            M: 0,
            F: 0,
        },
        opt2: {
            M: 0,
            F: 0,
        },
    };

    totalVoteCount = 0;
    genderData = [];
    ageData = [];




    constructor(
        public attrs: any = {},
    ) {
        this.opt1 = attrs.L;
        this.opt2 = attrs.R;
        this.do_ag();
        this.do_gender();
        this.total.opt1 = this.gender.opt1.M + this.gender.opt1.F;
        this.total.opt2 = this.gender.opt2.M + this.gender.opt2.F;
        this.totalVoteCount = this.total.opt1 + this.total.opt2;
    }

    get text() {
        const ret = `${this.textGender}  |  ${this.textAge}`;
        return ret;
    }

    get textGender() {
        let ret = '';
        for (const item of this.genderData) {
            if (ret.length > 0) {
                ret += ',';
            }
            ret += `${item.label} ${item.total}명`;
        }
        return ret;
    }


    get textAge() {
        let ret = '';
        for (const item of this.ageData) {
            if (ret.length > 0) {
                ret += ',';
            }
            ret += `${item.label} ${item.total}명`;
        }
        return ret;
    }

    do_ag() {
        const ftag = `do_ag(),`;

        const data: any = {};

        const keys = ['M', 'F']
        for (const key of keys) {
            const g1 = this.opt1[key];
            const agKeys1 = Object.keys(g1);
            for (const agKey of agKeys1) {
                // console.log(ftag, 'agKey=', agKey, g1[agKey]);
                this.ag.opt1[agKey] ||= 0;
                this.ag.opt1[agKey] += g1[agKey];
                data[agKey] ||= {};
                data[agKey].left ||= 0;
                data[agKey].left += g1[agKey];
            }
            const g2 = this.opt2[key];
            const agKeys2 = Object.keys(g2);
            for (const agKey of agKeys2) {
                this.ag.opt2[agKey] ||= 0;
                this.ag.opt2[agKey] += g2[agKey];
                data[agKey] ||= {};
                data[agKey].right ||= 0;
                data[agKey].right += g2[agKey];
            }
        }
        for (const key of AgeGroupKeys) {
            data[key].total = data[key].left + data[key].right;
            data[key].label = AgeGroupNames[key];
            data[key].isMax = false;
        }
        data.g70.label = '70대+';
        const items = Object.values(data);
        const max = _.maxBy(items, (item: any) => item.total);
        // console.log(ftag, { max });
        max.isMax = true;
        this.ageData = items;
        // console.log(ftag, {data});
    }

    do_gender() {
        const ftag = `do_gender(),`;
        const barData = {
            M: {
                label: '남성',
                left: 0,
                right: 0,
                total: 0,
                isMax: false,
            },
            F: {
                label: '여성',
                left: 0,
                right: 0,
                total: 0,
                isMax: false,
            },
        }

        const keys = ['M', 'F']
        for (const key of keys) {
            const g1 = this.opt1[key];
            const agKeys1 = Object.keys(g1);
            for (const agKey of agKeys1) {
                // console.log(ftag, 'agKey=', agKey, g1[agKey]);                
                this.gender.opt1[key] ||= 0;
                this.gender.opt1[key] += g1[agKey];
                barData[key].left += g1[agKey];
            }
            const g2 = this.opt2[key];
            const agKeys2 = Object.keys(g2);
            for (const agKey of agKeys2) {
                this.gender.opt2[key] ||= 0;
                this.gender.opt2[key] += g2[agKey];
                barData[key].right += g2[agKey];
            }
        }
        for (const key of keys) {
            barData[key].total = barData[key].left + barData[key].right;
            // barData[key].isMax = barData[key].left > barData[key].right;
        }
        const items = Object.values(barData);
        const max = _.maxBy(items, (item) => item.total);
        // console.log(ftag, { max });
        max.isMax = true;
        // console.log(ftag, { barData });
        this.genderData = items;
    }
}