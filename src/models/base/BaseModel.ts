import DateUtil from "@/util/DateUtil";

export interface IBase {
    objectId?: string;
    createdTs?: number;
    updatedTs?: number;
    deletedFlag?: string;
    creatorIdx?: string;
}

export class BaseModel {

    //////////
    changed = {};
    //////////
    constructor(
        public attrs: Partial<IBase> = {},
    ) {
    }
    //////////
    set(key: string, value: any) {
        this.attrs[key] = value;
        this.changed[key] = value;
    }

    get(key: string) {
        return this.attrs[key];
    }

    get objectId(): string {
        return this.attrs.objectId;
    }

    //////////
    getColumnValue(key: string) {
        switch (key) {
            case 'createdTs':
                return DateUtil.format(this.attrs.createdTs, 'YYYY-MM-DD HH:mm');
        }
        return this.attrs[key];
    }

    //////////
} // end of class
