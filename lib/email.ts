import { Resend } from "resend";
import { db } from "@/db";
import { emailLogs } from "@/db/schema";

const resend = new Resend(process.env.RESEND_API_KEY);
const fromEmail = process.env.RESEND_FROM_EMAIL || "noreply@stickeyboard.app";

export async function sendWelcomeEmail(email: string, name: string) {
  try {
    const { data, error } = await resend.emails.send({
      from: fromEmail,
      to: email,
      subject: "Welcome to Stickeyboard! 🎉",
      html: `
        <!DOCTYPE html>
        <html>
          <head>
            <meta charset="utf-8">
            <meta name="viewport" content="width=device-width, initial-scale=1.0">
          </head>
          <body style="font-family: -apple-system, BlinkMacSystemFont, 'Segoe UI', Roboto, sans-serif; line-height: 1.6; color: #333; max-width: 600px; margin: 0 auto; padding: 20px;">
            <div style="background: linear-gradient(135deg, #667eea 0%, #764ba2 100%); padding: 40px; text-align: center; border-radius: 8px 8px 0 0;">
              <h1 style="color: white; margin: 0; font-size: 32px;">Welcome to Stickeyboard!</h1>
            </div>
            <div style="background: #f9fafb; padding: 40px; border-radius: 0 0 8px 8px;">
              <p style="font-size: 18px; margin-top: 0;">Hi ${
                name || "there"
              }! 👋</p>
              <p>We're thrilled to have you join Stickeyboard! You now have access to the most beautiful sticky notes app for organizing your thoughts and boosting productivity.</p>
              
              <h2 style="color: #667eea;">🚀 Getting Started</h2>
              <ul style="padding-left: 20px;">
                <li>Create your first board</li>
                <li>Add colorful sticky notes</li>
                <li>Organize with drag-and-drop</li>
                <li>Share boards with your team</li>
              </ul>

              <div style="text-align: center; margin: 30px 0;">
                <a href="${
                  process.env.NEXT_PUBLIC_APP_URL
                }/dashboard" style="background: #667eea; color: white; padding: 14px 28px; text-decoration: none; border-radius: 6px; display: inline-block; font-weight: 600;">Go to Dashboard</a>
              </div>

              <p style="color: #666; font-size: 14px; margin-top: 30px; padding-top: 20px; border-top: 1px solid #ddd;">
                Need help? Reply to this email or visit our <a href="${
                  process.env.NEXT_PUBLIC_APP_URL
                }/help" style="color: #667eea;">help center</a>.
              </p>
            </div>
          </body>
        </html>
      `,
    });

    // Log email
    await db.insert(emailLogs).values({
      email,
      type: "welcome",
      status: error ? "failed" : "sent",
      metadata: { data, error },
    });

    return { success: !error, error };
  } catch (error) {
    console.error("Send welcome email error:", error);
    return { success: false, error };
  }
}

export async function sendPaymentSuccessEmail(
  email: string,
  name: string,
  planName: string,
  amount: number
) {
  try {
    const { data, error } = await resend.emails.send({
      from: fromEmail,
      to: email,
      subject: `Payment Confirmed - ${planName}`,
      html: `
        <!DOCTYPE html>
        <html>
          <head>
            <meta charset="utf-8">
          </head>
          <body style="font-family: -apple-system, BlinkMacSystemFont, 'Segoe UI', Roboto, sans-serif; line-height: 1.6; color: #333; max-width: 600px; margin: 0 auto; padding: 20px;">
            <div style="background: #10b981; padding: 40px; text-align: center; border-radius: 8px 8px 0 0;">
              <h1 style="color: white; margin: 0;">Payment Successful! ✓</h1>
            </div>
            <div style="background: #f9fafb; padding: 40px; border-radius: 0 0 8px 8px;">
              <p style="font-size: 18px;">Hi ${name}!</p>
              <p>Your payment has been successfully processed. Welcome to ${planName}!</p>
              
              <div style="background: white; padding: 20px; border-radius: 8px; margin: 20px 0;">
                <p style="margin: 0; color: #666; font-size: 14px;">Plan</p>
                <p style="margin: 5px 0 0; font-size: 20px; font-weight: 600;">${planName}</p>
                <p style="margin: 15px 0 0; color: #666; font-size: 14px;">Amount Paid</p>
                <p style="margin: 5px 0 0; font-size: 20px; font-weight: 600;">$${(
                  amount / 100
                ).toFixed(2)}</p>
              </div>

              <p>You now have access to all premium features including unlimited boards, advanced collaboration, and AI-powered search.</p>

              <div style="text-align: center; margin: 30px 0;">
                <a href="${
                  process.env.NEXT_PUBLIC_APP_URL
                }/dashboard" style="background: #10b981; color: white; padding: 14px 28px; text-decoration: none; border-radius: 6px; display: inline-block; font-weight: 600;">Start Creating</a>
              </div>
            </div>
          </body>
        </html>
      `,
    });

    await db.insert(emailLogs).values({
      email,
      type: "payment_success",
      status: error ? "failed" : "sent",
      metadata: { planName, amount, data, error },
    });

    return { success: !error, error };
  } catch (error) {
    console.error("Send payment email error:", error);
    return { success: false, error };
  }
}

export async function sendTrialEndingEmail(
  email: string,
  name: string,
  daysRemaining: number
) {
  try {
    const { data, error } = await resend.emails.send({
      from: fromEmail,
      to: email,
      subject: `Your trial ends in ${daysRemaining} days`,
      html: `
        <!DOCTYPE html>
        <html>
          <head>
            <meta charset="utf-8">
          </head>
          <body style="font-family: -apple-system, BlinkMacSystemFont, 'Segoe UI', Roboto, sans-serif; line-height: 1.6; color: #333; max-width: 600px; margin: 0 auto; padding: 20px;">
            <div style="background: #f59e0b; padding: 40px; text-align: center; border-radius: 8px 8px 0 0;">
              <h1 style="color: white; margin: 0;">Trial Ending Soon</h1>
            </div>
            <div style="background: #f9fafb; padding: 40px; border-radius: 0 0 8px 8px;">
              <p style="font-size: 18px;">Hi ${name}!</p>
              <p>Your Stickeyboard trial will end in <strong>${daysRemaining} days</strong>.</p>
              
              <p>Don't lose access to:</p>
              <ul>
                <li>Unlimited boards</li>
                <li>Real-time collaboration</li>
                <li>AI-powered features</li>
                <li>Advanced exports</li>
              </ul>

              <div style="text-align: center; margin: 30px 0;">
                <a href="${process.env.NEXT_PUBLIC_APP_URL}/dashboard/billing" style="background: #f59e0b; color: white; padding: 14px 28px; text-decoration: none; border-radius: 6px; display: inline-block; font-weight: 600;">Upgrade Now</a>
              </div>
            </div>
          </body>
        </html>
      `,
    });

    await db.insert(emailLogs).values({
      email,
      type: "trial_ending",
      status: error ? "failed" : "sent",
      metadata: { daysRemaining, data, error },
    });

    return { success: !error, error };
  } catch (error) {
    console.error("Send trial ending email error:", error);
    return { success: false, error };
  }
}

export async function sendBoardInviteEmail(
  email: string,
  inviterName: string,
  boardTitle: string,
  inviteToken: string
) {
  try {
    const { data, error } = await resend.emails.send({
      from: fromEmail,
      to: email,
      subject: `${inviterName} invited you to collaborate on "${boardTitle}"`,
      html: `
        <!DOCTYPE html>
        <html>
          <head>
            <meta charset="utf-8">
          </head>
          <body style="font-family: -apple-system, BlinkMacSystemFont, 'Segoe UI', Roboto, sans-serif; line-height: 1.6; color: #333; max-width: 600px; margin: 0 auto; padding: 20px;">
            <div style="background: #8b5cf6; padding: 40px; text-align: center; border-radius: 8px 8px 0 0;">
              <h1 style="color: white; margin: 0;">You're Invited! 🎉</h1>
            </div>
            <div style="background: #f9fafb; padding: 40px; border-radius: 0 0 8px 8px;">
              <p style="font-size: 18px;">Hi there!</p>
              <p><strong>${inviterName}</strong> has invited you to collaborate on the board <strong>"${boardTitle}"</strong> on Stickeyboard.</p>
              
              <div style="text-align: center; margin: 30px 0;">
                <a href="${process.env.NEXT_PUBLIC_APP_URL}/invite/${inviteToken}" style="background: #8b5cf6; color: white; padding: 14px 28px; text-decoration: none; border-radius: 6px; display: inline-block; font-weight: 600;">Accept Invitation</a>
              </div>

              <p style="color: #666; font-size: 14px;">This invitation will expire in 7 days.</p>
            </div>
          </body>
        </html>
      `,
    });

    await db.insert(emailLogs).values({
      email,
      type: "invite",
      status: error ? "failed" : "sent",
      metadata: { inviterName, boardTitle, data, error },
    });

    return { success: !error, error };
  } catch (error) {
    console.error("Send invite email error:", error);
    return { success: false, error };
  }
}






