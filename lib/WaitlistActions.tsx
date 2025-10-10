"use server";

import { Resend } from "resend";
import { prisma } from "./prisma";

const resend = new Resend(process.env.RESEND_API_KEY);

export async function waitlistAction({
  email,
}: {
  email: string;
}) {
  try {
    // 1️⃣ Save waitlist entry to DB
    const savedWaitlist = await prisma.waitlist.create({
      data: { email},
    });
    console.log("💾 Waitlist entry saved:", savedWaitlist);

    // 2️⃣ Prepare HTML email for customer (import your template if needed)
    const customerHtml = `
      <div style={{ width: '100%', backgroundColor: '#f4f6f8', padding: '24px 0' }}>
      <div style={{ maxWidth: 600, margin: '0 auto', background: '#fff', borderRadius: 12, overflow: 'hidden', boxShadow: '0 6px 18px rgba(15,23,42,0.06)' }}>
        <div style={{ padding: '20px 24px', textAlign: 'center' }}>
          <img src="../public/logo.svg" alt="FlexET" style={{ width: 120, height: 'auto' }} />
        </div>
        {/* Hero */}
        <div style={{ padding: '0 24px 20px 24px', textAlign: 'center' }}>
          <img src="../public/multiplescreens.png" alt="App preview" style={{ width: '100%', maxWidth: 560, borderRadius: 10, marginBottom: 14 }} />
          <h1 style={{ fontFamily: 'Helvetica Neue, Arial, sans-serif', fontSize: 22, margin: '12px 0 8px', color: '#0f1724' }}>
            You're on the FlexET waitlist, ${email}!
          </h1>
          <p style={{ margin: 0, fontFamily: 'Helvetica Neue, Arial, sans-serif', color: '#475569', fontSize: 15, lineHeight: 1.45 }}>
            Thanks for joining our community of athletes, trainers, and fitness fans. You're officially in line to get early access and exclusive updates.
          </p>
        </div>
        {/* Body */}
        <div style={{ padding: '0 24px 24px 24px', fontFamily: 'Helvetica Neue, Arial, sans-serif', color: '#374151' }}>
          <p><strong>What to expect next</strong></p>
          <ul style={{ margin: '12px 0 18px', paddingLeft: 18, color: '#334155' }}>
            <li style={{ marginBottom: 8 }}><strong>Early access:</strong> Beta invites before public launch.</li>
            <li style={{ marginBottom: 8 }}><strong>Sneak peeks:</strong> Behind-the-scenes product updates and tips.</li>
            <li style={{ marginBottom: 8 }}><strong>Influence:</strong> Opportunities to shape features with feedback.</li>
          </ul>
          <p><strong>Your next steps</strong></p>
          <ul style={{ margin: '12px 0 18px', paddingLeft: 18, color: '#334155' }}>
            <li>Follow us for live updates: <a href="https://instagram.com/yourbrand" target="_blank" rel="noopener" style={{ color: '#0ea5a4' }}>Instagram</a> • <a href="https://tiktok.com/@yourbrand" target="_blank" rel="noopener" style={{ color: '#0ea5a4' }}>TikTok</a></li>
            <li>Share your personal referral link with friends to move up the list:</li>
          </ul>
          <div style={{ textAlign: 'center', paddingBottom: 18 }}>
            <a
              href={referralLink}
              target="_blank"
              rel="noopener"
              style={{
                display: 'inline-block',
                textDecoration: 'none',
                fontWeight: 600,
                padding: '12px 22px',
                borderRadius: 10,
                fontFamily: 'Helvetica Neue, Arial, sans-serif',
                background: 'linear-gradient(90deg,#0ea5a4,#06b6d4)',
                color: '#fff',
                border: 0,
              }}
            >
              Share my referral link
            </a>
          </div>
          <p style={{ marginTop: 6 }}>
            If you have questions or want to share feedback, reply to this email — we read every message.
          </p>
        </div>
        <div style={{ padding: '0 24px 22px 24px' }}>
          <p style={{ margin: 0, fontFamily: 'Helvetica Neue, Arial, sans-serif', color: '#0f1724', fontWeight: 600 }}>See you soon,</p>
          <p style={{ margin: '4px 0 0 0', color: '#475569' }}>The FlexET Team</p>
          <p style={{ fontSize: 12, color: '#94a3b8', marginTop: 8 }}>Train. Track. Transform.</p>
        </div>
        <div style={{ background: '#f8fafc', padding: '16px 24px', textAlign: 'center', fontSize: 13, color: '#6b7280', borderTop: '1px solid #e6eef4' }}>
          <div>You're receiving this because you signed up for the FlexET waitlist.</div>
          <div style={{ marginTop: 8 }}>
            <a href="https://instagram.com/yourbrand" target="_blank" rel="noopener" style={{ textDecoration: 'none', color: '#0ea5a4', marginRight: 8 }}>Instagram</a> |
            <a href="https://tiktok.com/@yourbrand" target="_blank" rel="noopener" style={{ textDecoration: 'none', color: '#0ea5a4', marginLeft: 8 }}>TikTok</a>
          </div>
          <div style={{ marginTop: 10 }}>
            {unsubscribeLink ? (
              <a href={unsubscribeLink} target="_blank" rel="noopener" style={{ color: '#94a3b8', textDecoration: 'underline' }}>Unsubscribe</a>
            ) : null}
          </div>
          <div style={{ marginTop: 8, fontSize: 12, color: '#94a3b8' }}>
            FlexET • 123 Fitness Ave • Your City, Country
          </div>
        </div>
      </div>
    </div>
    `;

    // 3️⃣ Send confirmation email to customer
    const customerEmail = await resend.emails.send({
      from: "FlexET <noreply@flexet.me>",
      to: email,
      subject: "You're on the FlexET waitlist!",
      html: customerHtml,
    });

    console.log("📩 Waitlist email sent to customer:", customerEmail);

    // 4️⃣ Prepare notification email for admin
    const adminHtml = `
      <div style="font-family: sans-serif; padding: 20px;">
        <h2>📝 New Waitlist Signup</h2>
        <p><strong>Email:</strong> ${email}</p>
        <hr />
        <p>Saved in DB with ID: ${savedWaitlist.id}</p>
      </div>
    `;

    const adminEmail = await resend.emails.send({
      from: "FlexET <noreply@flexet.me>",
      to: "admin@flexet.me",
      subject: `New Waitlist Signup from ${email}`,
      html: adminHtml,
    });

    console.log("📩 Notification email sent to admin:", adminEmail);

    return {
      success: true,
      savedWaitlist,
      customerEmail,
      adminEmail,
    };
  } catch (err) {
    console.error("❌ Waitlist action error:", err);
    return {
      success: false,
      error: (err as Error).message,
      stack: (err as Error).stack,
    };
  }
}
