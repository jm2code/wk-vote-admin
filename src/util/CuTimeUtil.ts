import _ from 'lodash';
import DateUtil from './DateUtil';

export class CuTimeUtil {

    static msToMinutes(milliseconds: number): number {
        return milliseconds / (1000 * 60);
    }

    static minutesToMs(minutes: number): number {
        return minutes * (1000 * 60);
    }

    static getSeconds(milliseconds: number | string): number {
        const ms = Number(milliseconds) || 0;
        return (ms / 1000) % 60;
    }
    static getMinutes(milliseconds: number | string): number {
        const ms = Number(milliseconds) || 0;
        return (ms / (1000 * 60)) % 60;
    }
    static getHours(milliseconds: number | string): number {
        const ms = Number(milliseconds) || 0;
        return Math.floor(ms / (1000 * 60 * 60)) % 24;
    }
    static getMeridiem(milliseconds: number | string): 'AM' | 'PM' {
        const ms = Number(milliseconds) || 0;
        const h = CuTimeUtil.getHours(ms)
        const meridiem = h < 12 ? "AM" : "PM";
        return meridiem;
    }

    static msFormatHHmm(milliseconds: number | string): string {
        const ms = Number(milliseconds) || 0;
        const m = CuTimeUtil.getMinutes(ms)
        const h = CuTimeUtil.getHours(ms)
        // console.log(TAG, "diff", diff, DateUtil.format(diff, "HH:mm:ss"));
        const ret = `${_.padStart(h.toFixed(0), 2, "0")}:${_.padStart(m.toFixed(0), 2, "0")}`;
        return ret;
    }

    static msFormatHHmmss(ms: number): string {
        const s = CuTimeUtil.getHours(ms)
        const m = CuTimeUtil.getMinutes(ms)
        const h = CuTimeUtil.getHours(ms)
        // console.log(TAG, "diff", diff, DateUtil.format(diff, "HH:mm:ss"));
        const ret = `${_.padStart(h.toFixed(0), 2, "0")}:${_.padStart(m.toFixed(0), 2, "0")}:${_.padStart(s.toFixed(0), 2, "0")}`;
        return ret;
    }

    static msFormatHHmmMeridiem(ms: number): string {
        if (ms === 0) {
            return '';
        }
        const m = CuTimeUtil.getMinutes(ms)
        const h = CuTimeUtil.getHours(ms)
        const meridiem = CuTimeUtil.getMeridiem(ms)
        // console.log(TAG, "diff", diff, DateUtil.format(diff, "HH:mm:ss"));
        const ret = `${_.padStart(h.toFixed(0), 2, "0")}:${_.padStart(m.toFixed(0), 2, "0")} ${meridiem}`;
        return ret;
    }

    static isMidNight(date: Date): boolean {
        const text = DateUtil.format(date, 'HH:mm:ss');
        if (text === '00:00:00') {
            return true;
        }
        return false;
    }






}