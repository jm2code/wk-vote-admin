"use client";

import { useState } from "react";
import {
    TextField,
    Box,
    Button,
    Stack,
    Card,
    CardContent,
} from "@mui/material";
import { useStepperVote } from "./useStepperVote";


export const VoteJoinCount = () => {
    const {
        activeStep,
        handleNext,
        handleBack,
        handleReset,
    } = useStepperVote();
    const [title, setTitle] = useState("");
    return (
        <Stack spacing={2}>
            <Card
                variant="outlined"
            >
                <CardContent>
                    <Stack spacing={2}>
                        <h1>관리자만 가능: 투표 참여자 설정</h1>
                        <p>이 인터페이스는 관리자가 성별 및 연령대별 투표 참여자를 설정할 수 있도록 합니다. 아래는 예시 설정입니다:</p>

                        <Card variant="outlined"
                        style={{
                            padding: "1rem",
                            margin: "1rem",
                            borderRadius: "10px",
                        }}
                        >
                            <table>
                                <thead>
                                    <tr>
                                        <th>연령대</th>
                                        <th>남자 (100명)</th>
                                        <th>여자 (200명)</th>
                                    </tr>
                                </thead>
                                <tbody>
                                    <tr>
                                        <td>10대</td>
                                        <td>0</td>
                                        <td>60</td>
                                    </tr>
                                    <tr>
                                        <td>20대</td>
                                        <td>20</td>
                                        <td>60</td>
                                    </tr>
                                    <tr>
                                        <td>30대</td>
                                        <td>30</td>
                                        <td>60</td>
                                    </tr>
                                    <tr>
                                        <td>40대</td>
                                        <td>50</td>
                                        <td>40</td>
                                    </tr>
                                    <tr>
                                        <td>50대</td>
                                        <td>0</td>
                                        <td>40</td>
                                    </tr>
                                    <tr>
                                        <td>60대</td>
                                        <td>0</td>
                                        <td>40</td>
                                    </tr>
                                    <tr>
                                        <td>70대 이상</td>
                                        <td>50</td>
                                        <td>0</td>
                                    </tr>
                                </tbody>
                            </table>
                        </Card>

                        <p><strong>참고:</strong> 추후 일반 사용자도 설정할 수 있도록 확장할 예정입니다.</p>
                    </Stack>
                </CardContent>

            </Card>

            <Box sx={{ mb: 2 }}>
                <Button
                    variant="contained"
                    onClick={handleNext}
                    sx={{ mt: 1, mr: 1 }}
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