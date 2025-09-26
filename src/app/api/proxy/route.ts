import { NextRequest, NextResponse } from 'next/server';
import { cookies } from "next/headers";

export async function POST(req: NextRequest) {
    try {
        const body = await req.json();
        
        const response = await fetch("http://swing-trader.rs:8080/AuthUser", {
            headers: {
                "Content-Type": "application/json",
            },
            method: "POST",
            body: JSON.stringify(body),
        });

        // Check if response is ok and has content
        if (!response.ok) {
            console.error('Auth API error:', response.status, response.statusText);
            return NextResponse.json({status: "error", message: "Authentication failed"}, {status: 401});
        }

        // Check if response has content before parsing JSON
        const responseText = await response.text();
        if (!responseText || responseText.trim() === '') {
            console.error('Empty response from auth API');
            return NextResponse.json({status: "error", message: "Empty response from server"}, {status: 401});
        }

        let data;
        try {
            data = JSON.parse(responseText);
        } catch (parseError) {
            console.error('Failed to parse JSON response:', parseError);
            return NextResponse.json({status: "error", message: "Invalid response format"}, {status: 401});
        }

        if (response.status === 200 && data) {
            const cookieStore = await cookies();
            cookieStore.set("token", data, {
                httpOnly: true,
                secure: process.env.NODE_ENV === "production",
                maxAge: 60 * 60 * 24 * 30,
                path: "/",
            });
            return NextResponse.json({status: "success"}, {status: 200});
        }
        
        return NextResponse.json({status: "error", message: "Authentication failed"}, {status: 401});
    } catch (error) {
        console.error('Proxy error:', error);
        return NextResponse.json({status: "error", message: "Internal server error"}, {status: 500});
    }
}