import {NextRequest, NextResponse} from "next/server";

const API_BASE_URL = process.env.API_URL || 'http://localhost:8000';

export async function POST(request: NextRequest) {
    try {
        const body = await request.json();
        const { customer_id, balance } = body;

        if (!customer_id) {
            return NextResponse.json(
                {error: "Customer ID is required"},
                {status: 400}
            );
        }

        if (balance === undefined || balance < 0) {
            return NextResponse.json(
                {error: "Valid balance is required"},
                {status: 400}
            );
        }

        const url = `${API_BASE_URL}/create-account`;

        const response = await fetch(url, {
            method: 'POST',
            headers: {
                'Content-Type': 'application/json'
            },
            body: JSON.stringify({
                customer_id,
                balance: parseFloat(balance),
            })
        });

        if (!response.ok) {
            throw new Error(`Failed to create account: ${response.statusText}`);
        }

        const data = await response.json();
        return NextResponse.json(data);
    } catch (error) {
        console.error("Error creating account:", error);
        return NextResponse.json(
            {error: "Failed to create account"},
            {status: 500}
        );
    }
}
