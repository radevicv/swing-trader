import { NextRequest, NextResponse } from 'next/server';
import { cookies } from "next/headers";

export async function POST(req: NextRequest) {
    try {
        console.log('CreateTask API called');
        
        const cookieStore = await cookies();
        const token = cookieStore.get("token");
        
        if (!token) {
            console.log('No token found');
            return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
        }

        const body = await req.json();
        console.log('Request body:', body);
        console.log('Token:', token.value);
        
        const response = await fetch("http://swing-trader.rs:8080/CreateTask", {
            headers: {
                "Content-Type": "application/json",
                "Authorization": `Bearer ${token.value}`,
            },
            method: "POST",
            body: JSON.stringify(body),
        });

        console.log('External API response status:', response.status);
        console.log('External API response headers:', Object.fromEntries(response.headers.entries()));

        if (!response.ok) {
            const errorText = await response.text();
            console.error('External API error response:', errorText);
            throw new Error(`HTTP error! status: ${response.status}, message: ${errorText}`);
        }

        const responseData = await response.json();
        console.log('External API response data:', responseData);
        
        return NextResponse.json(responseData, { status: 200 });

    } catch (error) {
        console.error('Error creating task:', error);
        return NextResponse.json(
            { error: `Failed to create task: ${error instanceof Error ? error.message : 'Unknown error'}` }, 
            { status: 500 }
        );
    }
}
