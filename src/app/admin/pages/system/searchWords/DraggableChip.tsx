import React from 'react';
import { useDrag, useDrop } from 'react-dnd';
import { Chip } from '@mui/material';
import { useTagList } from '@/hooks/useTagList';

const ItemType = 'TAG';

export const DraggableChip = ({ item, index, moveChip }) => {

    const {
        tagList,
        tags_list,
        tags_update,
        isLoading,
        setValue,
    } = useTagList();

    const [, ref] = useDrag({
        type: ItemType,
        item: { index },
    });

    const [, drop] = useDrop({
        accept: ItemType,
        hover: (draggedItem: any) => {
            // if (draggedItem.index !== index) {
            //     moveChip(draggedItem.index, index);
            //     draggedItem.index = index;
            // }
        },
        drop: (draggedItem: any) => {
            if (draggedItem.index !== index) {
                moveChip(draggedItem.index, index);
                draggedItem.index = index;
            }
        },
    });

    return (
        <div ref={(node) => { ref(node); drop(node); }}>
            <Chip
                label={item}
                onDelete={() => {
                    const list = tagList.filter((v) => v !== item);
                    setValue('tagList', list);
                }}
                style={{
                    margin: '0.2rem',
                }}
            />
        </div>
    );
};