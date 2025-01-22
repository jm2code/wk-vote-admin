import QueryParams from "../params/QueryParams";


export class ColumnHeader {

    static readonly Sort = {
        none: 'none',
        desc: 'order_desc',
        asce: 'order_asce',
    }

    constructor(
        public code: string,
        public name: string = null,
        public sort: string = null,
        public required = false,
        public show = true,
    ) {
        if (this.required) {
            this.show = true;
        }
    }

    get isNone(): boolean {
        return this.sort === ColumnHeader.Sort.none;
    }

    get icon(): string {
        if (!this.sort) {
            return;
        }
        switch (this.sort) {
            case ColumnHeader.Sort.desc: return 'expand_less';
            case ColumnHeader.Sort.asce: return 'expand_more';
            case ColumnHeader.Sort.none: return 'unfold_more';
        }
        // switch (this.sort) {
        //     case ColumnHeader.Sort.desc: return 'assets/svg/icons/sort-down.svg';
        //     case ColumnHeader.Sort.asce: return 'assets/svg/icons/sort-up.svg';
        //     case ColumnHeader.Sort.none: return 'assets/svg/icons/swap-vertical.svg';
        // }
    }

    static find(columns: ColumnHeader[], code: string): ColumnHeader {
        const ftag = `find(${code}),`;
        
        // console.log(ftag, 'columns=', columns);
        for (const c of columns) {
            // console.log(ftag, 'code=', c.code);
            if (c.code === code) {
                return c;
            }
        }
    }

    get toggle(): string {
        if (!this.sort) {
            return;
        }
        switch (this.sort) {
            case ColumnHeader.Sort.desc: return ColumnHeader.Sort.asce;
        }
        return ColumnHeader.Sort.desc;
    }

    static updateOrders(items: ColumnHeader[], qp = new QueryParams()) {
        const ftag = `updateOrders(),`;
        // console.log(ftag, 'qp=', qp);

        for (const item of items) {
            if (item.sort) {
                item.sort = ColumnHeader.Sort.none;
            }
        }
        if (qp.order_asce) {
            const item = ColumnHeader.find(items, qp.order_asce);
            if (item) {
                item.sort = ColumnHeader.Sort.asce;
                // console.log(ftag, 'item=', item);
            }
        }
        if (qp.order_desc) {
            const item = ColumnHeader.find(items, qp.order_desc);
            // console.log(ftag, 'item=', item);
            if (item) {
                item.sort = ColumnHeader.Sort.desc;
                // console.log(ftag, 'item=', item);
            }
        }
    }

}
