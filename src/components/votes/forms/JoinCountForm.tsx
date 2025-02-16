"use client";

import { useState, useEffect } from "react";
import {
    TextField,
    Table,
    TableBody,
    TableCell,
    TableContainer,
    TableHead,
    TableRow,
    Paper,
} from "@mui/material";
import { AgeGroupKeys, IAgeGroup } from "@/models/vote/IAgeGroup";
import { useVote } from "@/hooks/useVote";
import { AgeTableRow } from "./AgeTableRow";

interface AgeGroupCount {
    male: number;
    female: number;
    total: number;
}

interface VoteCountState {
    [key: string]: AgeGroupCount;
}

export const JoinCountForm = () => {


    const initialState: VoteCountState = {
        '10대': { male: 0, female: 0, total: 0 },
        '20대': { male: 0, female: 0, total: 0 },
        '30대': { male: 0, female: 0, total: 0 },
        '40대': { male: 0, female: 0, total: 0 },
        '50대': { male: 0, female: 0, total: 0 },
        '60대': { male: 0, female: 0, total: 0 },
        '70대 이상': { male: 0, female: 0, total: 0 },
    };

    const {
        voteModel,
        setValid,
    } = useVote();

    const [totals, setTotals] = useState({ male: 0, female: 0, total: 0 });
    const [joinCountLimit, set_joinCountLimit] = useState<IAgeGroup>(voteModel.joinCountLimit);



    const handleChange = () => {
        const total = {
            male: 0,
            female: 0,
        }
        for (const key of Object.keys(voteModel.joinCountLimit)) {
            const item = voteModel.joinCountLimit[key];
            total.male += item.male;
            total.female += item.female;
        }
        setTotals({
            male: total.male,
            female: total.female,
            total: total.male + total.female,
        });
        setValid('joinCountLimit');
    }

    return (


        <TableContainer component={Paper} variant="outlined" style={{
            maxWidth: '600px',
        }}>
            <Table size="small">
                <TableHead>
                    <TableRow
                        style={{
                            backgroundColor: '#f5f5f5'
                        }}
                    >
                        <TableCell>연령대</TableCell>
                        <TableCell align="center"
                        >남성</TableCell>
                        <TableCell align="center">여성</TableCell>
                        <TableCell align="center">소계</TableCell>
                    </TableRow>
                </TableHead>
                <TableBody>
                    {
                        AgeGroupKeys.map((ageGroup) => (
                            <AgeTableRow
                                key={ageGroup}
                                ageKey={ageGroup}
                                ageGroup={joinCountLimit[ageGroup] || {}}
                                onChange={handleChange}
                            />
                        ))
                    }
                    <TableRow sx={{ '& td': { fontWeight: 'bold' } }}
                        style={{
                            backgroundColor: '#f5f5f5'
                        }}
                    >
                        <TableCell>총계</TableCell>
                        <TableCell align="center">{totals.male}</TableCell>
                        <TableCell align="center">{totals.female}</TableCell>
                        <TableCell align="center">{totals.total}</TableCell>
                    </TableRow>
                </TableBody>
            </Table>
        </TableContainer>
    )
}