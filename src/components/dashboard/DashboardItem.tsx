import { Card, Paper, Stack } from "@mui/material";


export const DashboardItem = (
    props: {
        title: string;
        value: string;
    }
) => {
    return (
        <Paper variant="outlined"
            className="mx-auto w-[300px] h-[200px] flex max-w-xs flex-col gap-y-4 p-4 justify-center items-center cursor-pointer hover:box-shadow-2xl  hover:drop-shadow-2xl transition-all duration-1000"
        >
            <dt className="text-base leading-7 text-gray-700">
                {props.title}
            </dt>
            <dd className="order-first text-3xl font-semibold tracking-tight text-gray-900 sm:text-5xl">
                {props.value}
            </dd>
        </Paper>
    );
}