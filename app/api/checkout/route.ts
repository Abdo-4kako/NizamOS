import { NextResponse } from "next/server";
import Stripe from "stripe";
import bcrypt from "bcryptjs";

const stripe = new Stripe(process.env.STRIPE_SECRET_KEY as string);

export async function POST(req: Request) {
  try {
    const { tenantName, userName, email, password, plan } = await req.json();

    if (!tenantName || !userName || !email || !password || !plan) {
      return NextResponse.json({ error: "جميع الحقول مطلوبة" }, { status: 400 });
    }

    let priceId = "";
    if (plan === "basic") priceId = process.env.STRIPE_PRICE_BASIC as string;
    else if (plan === "business") priceId = process.env.STRIPE_PRICE_BUSINESS as string;
    else if (plan === "enterprise") priceId = process.env.STRIPE_PRICE_ENTERPRISE as string;

    const hashedPassword = await bcrypt.hash(password, 10);

    const session = await stripe.checkout.sessions.create({
      payment_method_types: ["card"],
      mode: "subscription",
      line_items: [
        {
          price: priceId,
          quantity: 1,
        },
      ],
      success_url: `${process.env.NEXT_PUBLIC_URL}/api/register/confirm?session_id={CHECKOUT_SESSION_ID}`,
      cancel_url: `${process.env.NEXT_PUBLIC_URL}/register?canceled=true`,
      metadata: {
        tenantName,
        userName,
        email,
        hashedPassword,
      },
    });

    return NextResponse.json({ url: session.url });
  } catch (error) {
    return NextResponse.json({ error: (error as Error).message }, { status: 500 });
  }
}