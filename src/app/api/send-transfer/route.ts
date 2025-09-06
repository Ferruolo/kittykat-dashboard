import { NextRequest, NextResponse } from "next/server";

const API_BASE_URL = process.env.API_URL || 'http://localhost:8000';

export async function POST(request: NextRequest) {
    try {
        const body = await request.json();
        const { sender_account_id, receiver_account_id, amount } = body;

        if (!sender_account_id) {
            return NextResponse.json(
                { error: "Sender account ID is required" },
                { status: 400 }
            );
        }

        if (!receiver_account_id) {
            return NextResponse.json(
                { error: "Receiver account ID is required" },
                { status: 400 }
            );
        }

        if (amount === undefined || amount <= 0) {
            return NextResponse.json(
                { error: "Valid amount is required" },
                { status: 400 }
            );
        }

        const url = `${API_BASE_URL}/create-transaction`;

        const response = await fetch(url, {
            method: 'POST',
            headers: {
                'Content-Type': 'application/json'
            },
            body: JSON.stringify({
                sender_account_id,
                receiver_account_id,
                amount: parseFloat(amount)
            })
        });

        if (!response.ok) {
            throw new Error(`Failed to create transaction: ${response.statusText}`);
        }

        const data = await response.json();
        return NextResponse.json(data);
    } catch (error) {
        console.error("Error creating transaction:", error);
        return NextResponse.json(
            { error: "Failed to create transaction" },
            { status: 500 }
        );
    }
}