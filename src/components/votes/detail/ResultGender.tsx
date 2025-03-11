import { Accordion, AccordionDetails, AccordionSummary, Box, Button, Card, CardContent, Checkbox, Container, Divider, FormControlLabel, InputBase, Paper, Stack, Switch, TextField, Typography } from "@mui/material"
import React from "react";
import { useVote } from "@/hooks/useVote";
import Table from '@mui/material/Table';
import TableBody from '@mui/material/TableBody';
import TableCell from '@mui/material/TableCell';
import TableContainer from '@mui/material/TableContainer';
import TableHead from '@mui/material/TableHead';
import TableRow from '@mui/material/TableRow';
import { ClSpinner } from "@/components/spinner/ClSpinner";

export const ResultGender = () => {
  const TAG = 'ResultGender:';
  const {
    isLoading,
    voteModel,
    vote_update,
    setValue,
    collect,
  } = useVote();

  const options = [
    voteModel.opt1,
    voteModel.opt2,
  ]


  if (!voteModel || !collect) {
    return <ClSpinner />
  }

  // console.log(TAG, { voteModel });
  // console.log(TAG, { collect });



  // console.log(TAG, { voteModel });

  return (

    <TableContainer component={Paper}
      style={{
        overflow: 'hidden',
      }}
    >
      <Table sx={{ minWidth: 300 }} size="small" aria-label="a dense table"
      >
        <TableHead>
          <TableRow
          style={{
            backgroundColor: '#f5f5f5',
          }}
          >
            <TableCell>성별 투표 인원 수</TableCell>
            {options.map((row, index) => (
              <TableCell
                key={index}
                align="right"
                style={{
                  maxWidth: 100,
                  overflow: 'hidden',
                  textOverflow: 'ellipsis',
                  whiteSpace: 'nowrap',
                }}
              >{row.attrs.title}</TableCell>
            ))}
          </TableRow>
        </TableHead>
        <TableBody>
          {collect.genderData.map((row) => (
            <TableRow
              key={row.label}
              sx={{ '&:last-child td, &:last-child th': { border: 0 } }}
            >
              <TableCell component="th" scope="row">
                {row.label}
              </TableCell>
              <TableCell align="right">{row.left}</TableCell>
              <TableCell align="right">{row.right}</TableCell>
            </TableRow>
          ))}
        </TableBody>
      </Table>
    </TableContainer>
  )
}