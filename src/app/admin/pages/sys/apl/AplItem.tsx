
import * as React from 'react';
import dynamic from "next/dynamic";
import Accordion from '@mui/material/Accordion';
import AccordionDetails from '@mui/material/AccordionDetails';
import AccordionSummary from '@mui/material/AccordionSummary';
import Typography from '@mui/material/Typography';
import ExpandMoreIcon from '@mui/icons-material/ExpandMore';

export const AplItem = (props: { item: any }) => {

    const DynamicReactJson = dynamic(() => import('react-json-view'), { ssr: false });

    return (
        <Accordion>
            <AccordionSummary
                expandIcon={<ExpandMoreIcon />}
            >
                <Typography component="span" sx={{ width: '33%', flexShrink: 0 }}>
                    {props.item.phone}
                </Typography>
                <Typography component="span" sx={{ color: 'text.secondary' }}>
                    {props.item.id}
                </Typography>
            </AccordionSummary>
            <AccordionDetails>
                <DynamicReactJson
                    name='data'
                    theme={'pop'}
                    src={props.item}
                    style={{
                        padding: '16px',
                    }} />
            </AccordionDetails>
        </Accordion>
    )
}