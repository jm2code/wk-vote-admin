import InputLabel from '@mui/material/InputLabel';
import MenuItem from '@mui/material/MenuItem';
import FormControl from '@mui/material/FormControl';
import Select, { SelectChangeEvent } from '@mui/material/Select';
import React from "react";
import { AccuseModel } from '@/models/accuse/AccuseModel';
import { useQueryParams } from '@/hooks/useQueryParams';
import { usePathname, useRouter } from 'next/navigation';
import { run } from 'node:test';
import { ClLoader } from '../spinner/ClLoader';
import { ClSpinner } from '../spinner/ClSpinner';


export const AccuseStatusFilter = () => {

    const TAG = 'AccuseStatusFilter:';

    const [qp] = useQueryParams();
    const pathname = usePathname();
    const router = useRouter();

    const runQuery = () => {
        const ftag = `runQuery(),`;
        const url = `${pathname}?${qp.queryString}`;
        console.log(ftag, 'url=', url);
        router.replace(url, { shallow: true } as any);
    }

    React.useEffect(() => {
        if (qp) {
            // qp.addKeys = ['status'];
            qp.attrs.status ||= 'wait';
        }
    }, [qp]);

    const items = [
        {
            label: AccuseModel.StatusName.wait,
            value: 'wait',
        },
        {
            label: AccuseModel.StatusName.done,
            value: 'done',
        },
        {
            label: '전체 상태',
            value: 'all',
        },
    ];
    const handleChange = (event: SelectChangeEvent) => {
        qp.attrs.status = event.target.value;
        runQuery();
    }

    if (!qp) {
        return <ClSpinner />
    }

    return (
        <FormControl size="small"
            style={{ width: '150px' }}
        >
            <InputLabel id="demo-simple-select-label">
                처리 상태 선택
            </InputLabel>
            <Select
                // id="ExpertPicker"
                value={qp.attrs.status || 'all'}
                label="처리 상태 선택"
                onChange={handleChange}
                variant="outlined"
            >
                {
                    items.map((item, index) => {
                        return (
                            <MenuItem key={item.value} value={item.value}>
                                {item.label}
                            </MenuItem>
                        )
                    })
                }
            </Select>
        </FormControl>
    )
}