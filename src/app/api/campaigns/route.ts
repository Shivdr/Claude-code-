import { NextResponse } from "next/server";
import { getServerSession } from "next-auth";
import { authOptions } from "@/lib/auth";
import { db } from "@/lib/db";
import { generateSlug } from "@/lib/utils";

export async function GET() {
  try {
    const session = await getServerSession(authOptions);

    if (!session?.user?.id) {
      return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
    }

    const campaigns = db.campaigns.findByUserId(session.user.id);

    // Add subscriber count to each campaign
    const campaignsWithStats = campaigns.map((campaign) => ({
      ...campaign,
      subscriberCount: db.subscribers.count(campaign.id),
    }));

    return NextResponse.json(campaignsWithStats);
  } catch (error) {
    console.error("Error fetching campaigns:", error);
    return NextResponse.json(
      { error: "Something went wrong" },
      { status: 500 }
    );
  }
}

export async function POST(request: Request) {
  try {
    const session = await getServerSession(authOptions);

    if (!session?.user?.id) {
      return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
    }

    const body = await request.json();
    const { name, headline, description } = body;

    if (!name || !headline) {
      return NextResponse.json(
        { error: "Name and headline are required" },
        { status: 400 }
      );
    }

    const slug = generateSlug(name);

    const campaign = db.campaigns.create({
      name,
      slug,
      headline,
      description: description || null,
      logoUrl: null,
      bgColor: "#6366f1",
      textColor: "#ffffff",
      buttonColor: "#4f46e5",
      buttonText: "Join Waitlist",
      successMessage: "You're on the list! Check your email for confirmation.",
      referralEnabled: true,
      referralReward: "Share with friends to move up the list!",
      isActive: true,
      userId: session.user.id,
    });

    return NextResponse.json(campaign);
  } catch (error) {
    console.error("Error creating campaign:", error);
    return NextResponse.json(
      { error: "Something went wrong" },
      { status: 500 }
    );
  }
}
