import { NextRequest, NextResponse } from "next/server";

const API_BASE_URL = process.env.API_URL || 'http://localhost:8000';

export async function POST(request: NextRequest) {
    try {
        const body = await request.json();
        const { first_name, last_name, email } = body;

        if (!first_name) {
            return NextResponse.json(
                { error: "First name is required" },
                { status: 400 }
            );
        }

        if (!last_name) {
            return NextResponse.json(
                { error: "Last name is required" },
                { status: 400 }
            );
        }

        if (!email) {
            return NextResponse.json(
                { error: "Email is required" },
                { status: 400 }
            );
        }

        const url = `${API_BASE_URL}/create-customer`;

        const response = await fetch(url, {
            method: 'POST',
            headers: {
                'Content-Type': 'application/json'
            },
            body: JSON.stringify({
                first_name,
                last_name,
                email
            })
        });

        if (!response.ok) {
            throw new Error(`Failed to create customer: ${response.statusText}`);
        }

        const data = await response.json();
        return NextResponse.json(data);
    } catch (error) {
        console.error("Error creating customer:", error);
        return NextResponse.json(
            { error: "Failed to create customer" },
            { status: 500 }
        );
    }
}