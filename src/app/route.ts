
import { redirect } from "next/navigation";


export async function GET(req: Request) {
    const ftag = `GET(),`;
    const url = new URL(req.url);
    console.log(ftag, 'pathname=', url.pathname);
    redirect(`${url.pathname}admin`); // Navigate to the new post page
}
