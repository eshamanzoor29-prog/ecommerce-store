import { NextResponse } from "next/server";
import Stripe from "stripe";

const stripe = new Stripe(process.env.STRIPE_SECRET_KEY!);

export async function POST(req: Request) {
  try {
    const body = await req.json();

    const { cart, customer } = body;

    if (!cart || cart.length === 0) {
      return NextResponse.json(
        {
          error: "Cart is empty",
        },
        {
          status: 400,
        }
      );
    }

    const lineItems: Stripe.Checkout.SessionCreateParams.LineItem[] =
      cart.map(
        (item: {
          title: string;
          price: number;
          quantity: number;
        }) => ({
          price_data: {
            currency: "usd",

            product_data: {
              name: item.title,
            },

            unit_amount: Math.round(item.price * 100),
          },

          quantity: item.quantity,
        })
      );

    // ✅ Safe base URL: uses env var if it already has a scheme,
    // otherwise builds one from the request headers as a fallback.
    let baseUrl = process.env.NEXT_PUBLIC_BASE_URL;

    if (!baseUrl || !/^https?:\/\//i.test(baseUrl)) {
      const host = req.headers.get("host");
      const protocol = host?.includes("localhost") ? "http" : "https";
      baseUrl = `${protocol}://${host}`;
    }

    const session = await stripe.checkout.sessions.create({
      mode: "payment",

      line_items: lineItems,

      customer_email: customer.email,

      metadata: {
        name: customer.name,
        phone: customer.phone,
        address: customer.address,
        city: customer.city,
      },

      success_url: `${baseUrl}/order-success?session_id={CHECKOUT_SESSION_ID}`,

      cancel_url: `${baseUrl}/checkout/cart`,
    });

    return NextResponse.json({
      url: session.url,
    });
  } catch (error) {
    console.error("Stripe Checkout Error:", error);

    return NextResponse.json(
      {
        error: "Unable to start payment. Please try again.",
      },
      {
        status: 500,
      }
    );
  }
}