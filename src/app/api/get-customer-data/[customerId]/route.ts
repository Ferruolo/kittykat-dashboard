import {NextRequest, NextResponse} from "next/server";
import {getAllAccounts, getCustomerData} from "@/lib/api";

export async function GET(
    request: NextRequest,
    {params}: { params: Promise<{ customerId: string }> }
) {
    try {
        const { customerId } = await params;

        if (!customerId) {
            return NextResponse.json(
                {error: "Customer ID is required"},
                {status: 400}
            );
        }

        const [customerData, accountsData] = await Promise.all([
            getCustomerData(customerId),
            getAllAccounts(customerId)
        ]);

        return NextResponse.json({
            customerData,
            accountsData
        });
    } catch (error) {
        console.error("Error fetching customer data:", error);
        return NextResponse.json(
            {error: "Failed to fetch customer data"},
            {status: 500}
        );
    }
}