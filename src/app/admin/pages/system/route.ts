
import MenuConfig from "@/config/MenuConfig";
import { redirect } from "next/navigation";
import { NextRequest, NextResponse } from "next/server";


export async function GET(req: Request) {
    const ftag = `GET(),`;
    const url = new URL(req.url);
    // console.log(ftag, 'pathname=', url.pathname);
    redirect(`${url.pathname}/${MenuConfig.Cfg.system.children.searchWords.key}`); 
}
