import { sendPaymentConfirmationEmail } from "@/lib/mail/paymentConfirmation";

// Required when next.config has output: "export" (APIs usable in `next dev` only).
export const dynamic = "force-static";

export async function POST(req: Request) {
  try {
    const body = await req.json();
    const name = String(body.name || "").trim();
    const email = String(body.email || "").trim();
    const eventName = String(body.event || body.eventName || "").trim();
    const amount = String(body.amount || "").trim();
    const paymentId = String(body.paymentId || "").trim();
    const orderId = String(body.orderId || "").trim();

    if (!email) {
      return Response.json(
        { success: false, error: "Email is required" },
        { status: 400 },
      );
    }

    const result = await sendPaymentConfirmationEmail({
      name: name || "there",
      email,
      eventName: eventName || undefined,
      amount: amount || undefined,
      paymentId: paymentId || undefined,
      orderId: orderId || undefined,
    });

    return Response.json({
      success: true,
      messageId: result.messageId,
    });
  } catch (error: unknown) {
    console.error("Payment confirmation email failed:", error);
    return Response.json(
      {
        success: false,
        error:
          error instanceof Error
            ? error.message
            : "Unable to send payment confirmation email",
      },
      { status: 500 },
    );
  }
}
