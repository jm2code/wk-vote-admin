"use client";
//////////
import { usePathname } from "next/navigation";
import React, { useEffect } from "react";
//////////
export default function ScrollToTop() {
    const TAG = 'ScrollToTop';
    const pathname = usePathname();
    useEffect(() => {
        window.scrollTo(0, 0);
        // console.log(TAG, 'scrollY=', window.scrollY);
    }, [pathname]);
    return null;
}
//////////