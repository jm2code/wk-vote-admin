


export interface IAgeGroupItem {
    male: number;
    female: number;
}

export interface IAgeGroup {
    [key: string]: IAgeGroupItem;
}

export const AgeGroupKey = {
    g10: 'g10',
    g20: 'g20',
    g30: 'g30',
    g40: 'g40',
    g50: 'g50',
    g60: 'g60',
    g70: 'g70',
}

export const AgeGroupKeys = Object.keys(AgeGroupKey);

export const AgeGroupNames = {
    g10: '10대',
    g20: '20대',
    g30: '30대',
    g40: '40대',
    g50: '50대',
    g60: '60대',
    g70: '70대 이상',
}

export interface IJoinCountLimit {
    gender: {
        male: number;
        female: number;
    };
    age: {
        g10: number;
        g20: number;
        g30: number;
        g40: number;
        g50: number;
        g60: number;
        g70: number;
    };
}
