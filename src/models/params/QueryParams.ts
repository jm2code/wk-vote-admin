

import * as _ from 'lodash';
import { BaseModel, IBase } from '../base/BaseModel';

export interface IQueryParams extends IBase {
    pageNo?: number;
    pageSize?: number;
    totalCount?: number;
    sort_key?: string;
    sort_order?: string;
    searchKey?: string;
    searchWord?: string;
    modelName?: string;
    order_desc?: string;
    order_asce?: string;
    status?: string;
}

export default class QueryParams extends BaseModel {

    static readonly DefaultSize = 10;

    static readonly SortOrder = {
        asce: 'asce',
        desc: 'desc',
    };

    static readonly Keys = [
        'pageNo',
        'pageSize',
        'totalCount',
        'sort_key',
        'sort_order',
        'searchKey',
        'searchWord',
        'modelName',
        'order_desc',
        'order_asce',
        'userLevel',
        'siteIdx',
        'datClass',
        'category',
        'dkCreated',
        'creatorIdx',
        'visible',
        'modelIdx',
	'tag',
        'status',
    ];

    addKeys: string[] = [];


    constructor(public attrs: IQueryParams | any = {}) {
        super(_.clone(attrs));
        for (const key of QueryParams.Keys) {
            if (attrs[key]) {
                this.attrs[key] = attrs[key];
            }
        }
        this.attrs.pageNo = Number(this.pageNo || 0);
        if (this.pageNo < 0) {
            this.attrs.pageNo = 0;
        }
        this.attrs.pageSize = Number(this.pageSize || QueryParams.DefaultSize);
        this.attrs.totalCount = Number(this.totalCount || 0);
        // this.searchWord = this.searchWord;
        // if (this.searchWord) {
        //     this.searchWord = _.trim(this.searchWord);
        // }
    }

    get hasOrder(): boolean {
        if (this.order_asce || this.order_desc) {
            return true;
        }
        return false;
    }

    clearOrder() {
        this.attrs.order_asce = undefined;
        this.attrs.order_desc = undefined;
    }

    getAttrs(): any {
        const ftag = `getAttrs(),`;
        // console.log(ftag, 'attrs=', this.attrs);
        const ret = {};
        for (const key of QueryParams.Keys) {
            if (this.attrs[key]) {
                ret[key] = this.attrs[key];
            }
        }
        // console.log(ftag, 'addKeys=', this.addKeys);
        for (const key of this.addKeys) {
            // console.log(ftag, 'key=', key);
            if (this.attrs[key]) {
                ret[key] = this.attrs[key];
                // console.log(ftag, 'ret=', ret);

            }
        }
        return ret;
    }

    get qpBody(): any {
        return {
            queryParams: this.getAttrs(),
        };
    }

    setOrder(type: string, key: string) {
        const ftag = `setOrder(${type},${key}),`;

        this.clearOrder();

        this.attrs[type] = key;
        // console.log(ftag, '===');
    }

    get queryString(): string {
        const ftag = `queryString(),`;

        const attrs = _.clone(this.getAttrs());
        // console.log(ftag, 'attrs=', attrs);
        const params = new URLSearchParams(attrs);
        // console.log(ftag, 'params=', params);
        const q = params.toString();
        return q;
    }

    ////////////
    get order_asce() {
        return this.attrs.order_asce;
    }
    get order_desc() {
        return this.attrs.order_desc;
    }
    get pageNo() {
        return this.attrs.pageNo;
    }
    get pageSize() {
        return this.attrs.pageSize;
    }
    get totalCount() {
        return this.attrs.totalCount;
    }

    ////////////

} // end of class

