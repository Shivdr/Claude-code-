import { NextResponse } from "next/server";
import { db } from "@/lib/db";

export async function POST(request: Request) {
  try {
    const body = await request.json();
    const { email, campaignId, referralCode } = body;

    if (!email || !campaignId) {
      return NextResponse.json(
        { error: "Email and campaign ID are required" },
        { status: 400 }
      );
    }

    // Validate email format
    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    if (!emailRegex.test(email)) {
      return NextResponse.json(
        { error: "Invalid email format" },
        { status: 400 }
      );
    }

    // Check if campaign exists and is active
    const campaign = db.campaigns.findById(campaignId);
    if (!campaign) {
      return NextResponse.json(
        { error: "Campaign not found" },
        { status: 404 }
      );
    }

    if (!campaign.isActive) {
      return NextResponse.json(
        { error: "This waitlist is no longer accepting signups" },
        { status: 400 }
      );
    }

    // Check if already subscribed
    const existingSubscriber = db.subscribers.findByEmail(email, campaignId);
    if (existingSubscriber) {
      return NextResponse.json({
        success: true,
        message: "You're already on the waitlist!",
        position: existingSubscriber.position,
        referralCode: existingSubscriber.referralCode,
        referralCount: existingSubscriber.referralCount,
        alreadySubscribed: true,
      });
    }

    // Validate referral code if provided
    let referredBy: string | null = null;
    if (referralCode) {
      const referrer = db.subscribers.findByReferralCode(referralCode);
      if (referrer && referrer.campaignId === campaignId) {
        referredBy = referralCode;
        db.subscribers.incrementReferral(referralCode);
      }
    }

    // Create subscriber
    const subscriber = db.subscribers.create({
      email,
      campaignId,
      referredBy,
    });

    return NextResponse.json({
      success: true,
      message: campaign.successMessage,
      position: subscriber.position,
      referralCode: subscriber.referralCode,
      referralCount: 0,
    });
  } catch (error) {
    console.error("Subscribe error:", error);
    return NextResponse.json(
      { error: "Something went wrong" },
      { status: 500 }
    );
  }
}
