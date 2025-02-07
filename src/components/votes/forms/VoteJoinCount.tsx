"use client";

import { useState, useEffect } from "react";
import {
    TextField,
    Box,
    Button,
    Stack,
    Card,
    CardContent,
    Typography,
    Table,
    TableBody,
    TableCell,
    TableContainer,
    TableHead,
    TableRow,
    Paper
} from "@mui/material";
import { useStepperVote } from "./useStepperVote";

interface AgeGroupCount {
    male: number;
    female: number;
    total: number;
}

interface VoteCountState {
    [key: string]: AgeGroupCount;
}

export const VoteJoinCount = () => {
    const {
        activeStep,
        handleNext,
        handleBack,
        handleReset,
    } = useStepperVote();

    const initialState: VoteCountState = {
        '10대': { male: 0, female: 0, total: 0 },
        '20대': { male: 0, female: 0, total: 0 },
        '30대': { male: 0, female: 0, total: 0 },
        '40대': { male: 0, female: 0, total: 0 },
        '50대': { male: 0, female: 0, total: 0 },
        '60대': { male: 0, female: 0, total: 0 },
        '70대 이상': { male: 0, female: 0, total: 0 },
    };

    const [voteCounts, setVoteCounts] = useState<VoteCountState>(initialState);
    const [totals, setTotals] = useState({ male: 0, female: 0, total: 0 });

    // 입력값 변경 핸들러
    const handleCountChange = (ageGroup: string, gender: 'male' | 'female', value: string) => {
        const numValue = parseInt(value) || 0;
        setVoteCounts(prev => {
            const newGenderValue = {
                ...prev[ageGroup],
                [gender]: numValue
            };
            return {
                ...prev,
                [ageGroup]: {
                    ...newGenderValue,
                    total: newGenderValue.male + newGenderValue.female
                }
            };
        });
    };

    // 합계 계산
    useEffect(() => {
        const newTotals = Object.values(voteCounts).reduce(
            (acc, curr) => ({
                male: acc.male + curr.male,
                female: acc.female + curr.female,
                total: acc.male + acc.female + curr.male + curr.female
            }),
            { male: 0, female: 0, total: 0 }
        );
        setTotals(newTotals);
    }, [voteCounts]);

    return (
        <Stack spacing={2}>
            <Card variant="outlined">
                <CardContent>
                    <Stack spacing={2}>
                        <Typography variant="h5" component="h1">
                            투표 참여자 설정
                        </Typography>
                        <Typography variant="body2" color="text.secondary">
                            각 연령대별 성별 참여 인원을 입력해주세요.
                        </Typography>

                        <TableContainer component={Paper}>
                            <Table>
                                <TableHead>
                                    <TableRow>
                                        <TableCell>연령대</TableCell>
                                        <TableCell align="center">남성</TableCell>
                                        <TableCell align="center">여성</TableCell>
                                        <TableCell align="center">소계</TableCell>
                                    </TableRow>
                                </TableHead>
                                <TableBody>
                                    {Object.entries(voteCounts).map(([ageGroup, counts]) => (
                                        <TableRow key={ageGroup}>
                                            <TableCell>{ageGroup}</TableCell>
                                            <TableCell align="center">
                                                <TextField
                                                    type="number"
                                                    size="small"
                                                    value={counts.male || ''}
                                                    onChange={(e) => handleCountChange(ageGroup, 'male', e.target.value)}
                                                    inputProps={{ min: 0 }}
                                                />
                                            </TableCell>
                                            <TableCell align="center">
                                                <TextField
                                                    type="number"
                                                    size="small"
                                                    value={counts.female || ''}
                                                    onChange={(e) => handleCountChange(ageGroup, 'female', e.target.value)}
                                                    inputProps={{ min: 0 }}
                                                />
                                            </TableCell>
                                            <TableCell align="center">
                                                {counts.total}
                                            </TableCell>
                                        </TableRow>
                                    ))}
                                    <TableRow sx={{ '& td': { fontWeight: 'bold' } }}>
                                        <TableCell>총계</TableCell>
                                        <TableCell align="center">{totals.male}</TableCell>
                                        <TableCell align="center">{totals.female}</TableCell>
                                        <TableCell align="center">{totals.total}</TableCell>
                                    </TableRow>
                                </TableBody>
                            </Table>
                        </TableContainer>
                    </Stack>
                </CardContent>
            </Card>

            <Box sx={{ mb: 2 }}>
                <Button
                    variant="contained"
                    onClick={handleNext}
                    sx={{ mt: 1, mr: 1 }}
                    // disabled={totals.total === 0}
                >
                    등록
                </Button>
                <Button
                    onClick={handleBack}
                    sx={{ mt: 1, mr: 1 }}
                >
                    뒤로
                </Button>
            </Box>
        </Stack>
    )
}