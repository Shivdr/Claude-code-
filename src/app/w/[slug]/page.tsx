"use client";

import { useEffect, useState, use } from "react";
import { useSearchParams } from "next/navigation";

interface Campaign {
  id: string;
  name: string;
  headline: string;
  description: string | null;
  bgColor: string;
  textColor: string;
  buttonColor: string;
  buttonText: string;
  successMessage: string;
  referralEnabled: boolean;
  referralReward: string | null;
  isActive: boolean;
}

interface SignupResult {
  success: boolean;
  message: string;
  position: number;
  referralCode: string;
  referralCount: number;
  alreadySubscribed?: boolean;
}

export default function WaitlistPage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = use(params);
  const searchParams = useSearchParams();
  const refCode = searchParams.get("ref");

  const [campaign, setCampaign] = useState<Campaign | null>(null);
  const [loading, setLoading] = useState(true);
  const [email, setEmail] = useState("");
  const [submitting, setSubmitting] = useState(false);
  const [result, setResult] = useState<SignupResult | null>(null);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    fetch(`/api/waitlist/${slug}`)
      .then((res) => res.json())
      .then((data) => {
        if (data.error) {
          setError(data.error);
        } else {
          setCampaign(data);
        }
        setLoading(false);
      })
      .catch(() => {
        setError("Failed to load waitlist");
        setLoading(false);
      });
  }, [slug]);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!campaign) return;

    setSubmitting(true);
    setError(null);

    try {
      const response = await fetch("/api/subscribe", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          email,
          campaignId: campaign.id,
          referralCode: refCode,
        }),
      });

      const data = await response.json();

      if (!response.ok) {
        setError(data.error || "Something went wrong");
      } else {
        setResult(data);
      }
    } catch {
      setError("Something went wrong");
    } finally {
      setSubmitting(false);
    }
  };

  const shareUrl = typeof window !== "undefined" && result
    ? `${window.location.origin}/w/${slug}?ref=${result.referralCode}`
    : "";

  const copyToClipboard = () => {
    navigator.clipboard.writeText(shareUrl);
  };

  if (loading) {
    return (
      <div className="min-h-screen flex items-center justify-center bg-gray-900">
        <div className="animate-spin rounded-full h-8 w-8 border-b-2 border-white"></div>
      </div>
    );
  }

  if (error && !campaign) {
    return (
      <div className="min-h-screen flex items-center justify-center bg-gray-900 text-white">
        <div className="text-center">
          <h1 className="text-2xl font-bold mb-2">Waitlist Not Found</h1>
          <p className="text-gray-400">{error}</p>
        </div>
      </div>
    );
  }

  if (!campaign) return null;

  return (
    <div
      className="min-h-screen flex items-center justify-center px-4"
      style={{ backgroundColor: campaign.bgColor }}
    >
      <div className="max-w-md w-full text-center">
        <h1
          className="text-4xl md:text-5xl font-bold mb-4"
          style={{ color: campaign.textColor }}
        >
          {campaign.headline}
        </h1>

        {campaign.description && (
          <p
            className="text-lg mb-8 opacity-90"
            style={{ color: campaign.textColor }}
          >
            {campaign.description}
          </p>
        )}

        {!result ? (
          <form onSubmit={handleSubmit} className="space-y-4">
            {error && (
              <div className="bg-red-500/20 text-red-200 p-3 rounded-lg text-sm">
                {error}
              </div>
            )}

            {!campaign.isActive ? (
              <div
                className="p-4 rounded-lg opacity-80"
                style={{ backgroundColor: campaign.textColor, color: campaign.bgColor }}
              >
                This waitlist is no longer accepting signups.
              </div>
            ) : (
              <>
                <input
                  type="email"
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  placeholder="Enter your email"
                  required
                  className="w-full px-4 py-3 rounded-lg text-gray-900 text-lg focus:outline-none focus:ring-2 focus:ring-white/50"
                />
                <button
                  type="submit"
                  disabled={submitting}
                  className="w-full px-4 py-3 rounded-lg text-lg font-semibold transition-transform hover:scale-105 disabled:opacity-50"
                  style={{
                    backgroundColor: campaign.buttonColor,
                    color: "#ffffff",
                  }}
                >
                  {submitting ? "Joining..." : campaign.buttonText}
                </button>
              </>
            )}

            {refCode && (
              <p
                className="text-sm opacity-75"
                style={{ color: campaign.textColor }}
              >
                You were referred by a friend!
              </p>
            )}
          </form>
        ) : (
          <div className="space-y-6">
            <div
              className="p-6 rounded-xl"
              style={{ backgroundColor: "rgba(255,255,255,0.1)" }}
            >
              <div className="text-6xl mb-4">🎉</div>
              <h2
                className="text-2xl font-bold mb-2"
                style={{ color: campaign.textColor }}
              >
                {result.message}
              </h2>
              <p
                className="text-lg opacity-90"
                style={{ color: campaign.textColor }}
              >
                You are #{result.position} on the waitlist
              </p>
            </div>

            {campaign.referralEnabled && (
              <div
                className="p-6 rounded-xl"
                style={{ backgroundColor: "rgba(255,255,255,0.1)" }}
              >
                <h3
                  className="text-lg font-semibold mb-2"
                  style={{ color: campaign.textColor }}
                >
                  {campaign.referralReward || "Share to move up!"}
                </h3>
                <p
                  className="text-sm mb-4 opacity-80"
                  style={{ color: campaign.textColor }}
                >
                  You&apos;ve referred {result.referralCount} people
                </p>

                <div className="flex space-x-2">
                  <input
                    type="text"
                    value={shareUrl}
                    readOnly
                    className="flex-1 px-3 py-2 rounded-lg text-sm bg-white/10 text-white border border-white/20"
                  />
                  <button
                    onClick={copyToClipboard}
                    className="px-4 py-2 rounded-lg text-sm font-medium bg-white/20 hover:bg-white/30 transition-colors"
                    style={{ color: campaign.textColor }}
                  >
                    Copy
                  </button>
                </div>

                <div className="flex justify-center space-x-4 mt-4">
                  <a
                    href={`https://twitter.com/intent/tweet?text=I just joined the waitlist!&url=${encodeURIComponent(shareUrl)}`}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="px-4 py-2 rounded-lg text-sm font-medium bg-[#1DA1F2] text-white hover:opacity-90 transition-opacity"
                  >
                    Share on X
                  </a>
                  <a
                    href={`https://www.linkedin.com/sharing/share-offsite/?url=${encodeURIComponent(shareUrl)}`}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="px-4 py-2 rounded-lg text-sm font-medium bg-[#0A66C2] text-white hover:opacity-90 transition-opacity"
                  >
                    Share on LinkedIn
                  </a>
                </div>
              </div>
            )}
          </div>
        )}

        <p
          className="mt-8 text-sm opacity-60"
          style={{ color: campaign.textColor }}
        >
          Powered by{" "}
          <a href="/" className="underline hover:opacity-80">
            WaitlistPro
          </a>
        </p>
      </div>
    </div>
  );
}
