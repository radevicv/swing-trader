import { NextRequest, NextResponse } from 'next/server';
import { cookies } from "next/headers";
export async function POST(req: NextRequest) {
    const body = await req.json();
    const response = await fetch("http://swing-trader.rs:8080/AuthUser", {
        headers: {
            "Content-Type": "application/json",
        },
        method: "POST",
        body: JSON.stringify(body),
    })
    const data = await response.json();
    if(response.status === 200){
        const cookieStore = await cookies();
        cookieStore.set("token",data,{
            httpOnly: true,
            secure: process.env.NODE_ENV === "production",
            maxAge: 60 * 60 * 24 * 30,
            path: "/",
        });
        return NextResponse.json({status: "success"}, {status: 200});
    }
    return NextResponse.json({status: "error"}, {status: 401});
}