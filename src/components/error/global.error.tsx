// /dashboard/invoices/error.tsx
'use client';

import { useEffect } from 'react';

export default function GlobalError({ error, reset }) {
    useEffect(() => {
        // Here you could log the error or perform other error handling steps
    }, [error]);

    return (
        <div>
            <h1>An unexpected error occurred</h1>
            <p>We are sorry for the inconvenience. Please try again or contact support if the problem persists.</p>
            <button onClick={reset}>Try Again</button>
        </div>
    );
}