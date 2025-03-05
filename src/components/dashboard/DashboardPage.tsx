import { Container, Stack } from "@mui/material"
import React from "react";
import Grid from '@mui/material/Grid2';
import { useQueryParams } from "@/hooks/useQueryParams";
import { ColumnHeader } from "@/models/ui/ColumnHeader";
import { usePathname, useRouter } from "next/navigation";
import ListEmpty from "../ui/ListEmpty";
import TwTable from "../table/TwTable";
import { useAccuseList } from "@/hooks/useAccuseList";
import { AccuseModel } from "@/models/accuse/AccuseModel";
import { Chart } from "react-google-charts";
import { Dashboard } from "./Dashboard";


export const DashboardPage = () => {
    //////////
    const TAG = 'DashboardPage';
    //////////
    const router = useRouter();
    const pathname = usePathname();
    const [qp] = useQueryParams();

    const data = [
        ["Task", "Hours per Day"],
        ["Work", 9],
        ["Eat", 2],
        ["Commute", 2],
        ["Watch TV", 2],
        ["Sleep", 7],
      ];
    
      const options = {
        title: "My Daily Activities",
      };

    return (
        <Container maxWidth="lg">

            <Dashboard />
            

            <Grid
                container
                spacing={2}
                columns={12}
                sx={{ mb: (theme) => theme.spacing(2) }}
                className="mt-5"
            >

                {/* <Grid size={{ xs: 12, md: 12, lg: 6 }}>
                    <Stack spacing={2}>
                        <Chart
                            chartType="PieChart"
                            data={data}
                            options={options}
                            width={"100%"}
                            height={"400px"}
                        />
                    </Stack>
                </Grid> */}

                <Grid size={{ xs: 12, md: 12, lg: 6 }}>

                    <Stack spacing={2}>
                    </Stack>

                </Grid>

                <Grid size={{ xs: 12, md: 12, lg: 6 }}>
                </Grid>

            </Grid>

        </Container>
    )

}