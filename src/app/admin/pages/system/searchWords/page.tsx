'use client'

import { UnderDevelop } from "@/components/layout/UnderDevelop";
import React from "react";
import Chip from '@mui/material/Chip';
import Stack from '@mui/material/Stack';
import Paper from '@mui/material/Paper';
import InputBase from '@mui/material/InputBase';
import Divider from '@mui/material/Divider';
import IconButton from '@mui/material/IconButton';
import MenuIcon from '@mui/icons-material/Menu';
import SearchIcon from '@mui/icons-material/Search';
import DirectionsIcon from '@mui/icons-material/Directions';
import { Button, styled } from "@mui/material";
import AddIcon from '@mui/icons-material/Add';
import { useTagList } from "@/hooks/useTagList";
import _ from 'lodash';
import { Try } from "@mui/icons-material";
import { LoadingButton } from "@mui/lab";

const ListItem = styled('li')(({ theme }) => ({
  margin: theme.spacing(0.5),
}));

export default function Page() {
  const TAG = 'Page:';

  const {
    tagList,
    tags_list,
    tags_update,
    isLoading,
    setValue,
  } = useTagList();

  const [tag, set_tag] = React.useState('');

  React.useEffect(() => {
    tags_list();
  }, []);

  const onSubmit = async () => {
    const ftag = `${TAG}onSubmit(),`;
    try {
      await tags_update(tagList);
    } catch (err) {
      console.log(ftag, 'err=', err)
    }
  }


  return (
    <Stack spacing={5}>

      <Paper
        sx={{
          display: 'flex',
          justifyContent: 'center',
          flexWrap: 'wrap',
          listStyle: 'none',
          p: 0.5,
          m: 0,
        }}
        component="ul"
      >
        {tagList.map((item) => {

          return (
            <ListItem key={item}>
              <Chip
                label={item}
                onDelete={() => {
                  const list = tagList.filter((v) => v !== item);
                  setValue('tagList', list);
                }}
              />
            </ListItem>
          );
        })}
      </Paper>

      <Paper
        variant="outlined"
        component="form"
        sx={{ p: '2px 4px', display: 'flex', alignItems: 'center', width: 400 }}
      >
        <InputBase
          sx={{ ml: 1, flex: 1 }}
          placeholder="연관 검색어 추가"
          inputProps={{}}
          value={tag}
          onChange={(e) => {
            set_tag(e.target.value);
          }}
        />
        <Divider sx={{ height: 28, m: 0.5 }} orientation="vertical" />
        <IconButton
          disabled={tag.length === 0}
          onClick={() => {
            const list = [...tagList, tag];
            setValue('tagList', _.uniq(list));
            set_tag('');
          }}
        >
          <AddIcon />
        </IconButton>
        {/* <Button variant="contained">
          + 추가
        </Button> */}
      </Paper>
      <Divider />
      <Stack
        style={{
          width: '100%',
          display: 'flex',
          alignItems: 'flex-end',
        }}
      >
        <LoadingButton variant="contained" style={{
          width: '150px',
        }}
          loading={isLoading}
          onClick={onSubmit}
        >
          저장
        </LoadingButton>
      </Stack>
    </Stack>
  );
}
