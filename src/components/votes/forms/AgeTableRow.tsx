import { AgeGroupNames, IAgeGroupItem } from "@/models/vote/IAgeGroup";

import React, { useState, useEffect } from "react";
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


export const AgeTableRow = (props: {
    ageKey: string;
    ageGroup: IAgeGroupItem | any;
    onChange: (ageGroup: IAgeGroupItem) => void;
}) => {
    const [male, set_male] = React.useState(props.ageGroup.male);
    const [female, set_female] = React.useState(props.ageGroup.female);
    const [total, set_total] = React.useState(props.ageGroup.male + props.ageGroup.female);

    return (
        <TableRow>
            <TableCell
                style={{ minWidth: '150px' }}
            >{AgeGroupNames[props.ageKey]}
            </TableCell>
            <TableCell align="center">
                <TextField
                    style={{ maxWidth: '150px' }}
                    type="number"
                    size="small"
                    value={male || ''}
                    onChange={(e) => {
                        props.ageGroup.male = Number(e.target.value);
                        set_male(props.ageGroup.male);
                        set_total(props.ageGroup.male + props.ageGroup.female);
                        props.onChange(props.ageGroup);
                    }}
                    inputProps={{ min: 0 }}
                />
            </TableCell>
            <TableCell align="center">
                <TextField
                    style={{ maxWidth: '150px' }}
                    type="number"
                    size="small"
                    value={female || ''}
                    onChange={(e) => {
                        props.ageGroup.female = Number(e.target.value);
                        set_female(props.ageGroup.female);
                        set_total(props.ageGroup.male + props.ageGroup.female);
                        props.onChange(props.ageGroup);
                    }}
                    inputProps={{ min: 0 }}
                />
            </TableCell>
            <TableCell align="center"
                style={{
                    minWidth: '150px',
                    fontWeight: 'bold'
                }}
            >
                {total}
            </TableCell>
        </TableRow>
    )
}