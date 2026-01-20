import Razorpay from "razorpay";
import { NextRequest, NextResponse } from "next/server";

const razorpay = new Razorpay({
    key_id: process.env.RAZORPAY_KEY_ID!,
    key_secret: process.env.RAZORPAY_KEY_SECRET!,
});

export async function POST(request: NextRequest) {
    try {
        const { amount, service, customerName, customerEmail } = await request.json();

        // Create Razorpay order
        const order = await razorpay.orders.create({
            amount: amount * 100, // Amount in paise
            currency: "INR",
            receipt: `booking_${Date.now()}`,
            notes: {
                service,
                customerName,
                customerEmail,
            },
        });

        return NextResponse.json({
            orderId: order.id,
            amount: order.amount,
            currency: order.currency,
        });
    } catch (error) {
        console.error("Razorpay error:", error);
        return NextResponse.json(
            { error: "Failed to create payment order" },
            { status: 500 }
        );
    }
}
