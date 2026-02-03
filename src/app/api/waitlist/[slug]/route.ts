import { NextResponse } from "next/server";
import { db } from "@/lib/db";

export async function GET(
  request: Request,
  { params }: { params: Promise<{ slug: string }> }
) {
  try {
    const { slug } = await params;
    const campaign = db.campaigns.findBySlug(slug);

    if (!campaign) {
      return NextResponse.json(
        { error: "Waitlist not found" },
        { status: 404 }
      );
    }

    // Only return public fields
    return NextResponse.json({
      id: campaign.id,
      name: campaign.name,
      headline: campaign.headline,
      description: campaign.description,
      bgColor: campaign.bgColor,
      textColor: campaign.textColor,
      buttonColor: campaign.buttonColor,
      buttonText: campaign.buttonText,
      successMessage: campaign.successMessage,
      referralEnabled: campaign.referralEnabled,
      referralReward: campaign.referralReward,
      isActive: campaign.isActive,
    });
  } catch (error) {
    console.error("Error fetching waitlist:", error);
    return NextResponse.json(
      { error: "Something went wrong" },
      { status: 500 }
    );
  }
}
