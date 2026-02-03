"use client";

import { useEffect, useState, use } from "react";
import { useRouter } from "next/navigation";
import Link from "next/link";
import {
  Card,
  CardContent,
  CardHeader,
  CardTitle,
  CardDescription,
} from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import {
  BarChart,
  Bar,
  XAxis,
  YAxis,
  Tooltip,
  ResponsiveContainer,
} from "recharts";

interface Subscriber {
  id: string;
  email: string;
  referralCode: string;
  referralCount: number;
  position: number;
  createdAt: string;
}

interface Campaign {
  id: string;
  name: string;
  slug: string;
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
  stats: {
    total: number;
    signupsToday: number;
    referrals: number;
    dailySignups: { date: string; count: number }[];
  };
  subscribers: Subscriber[];
}

export default function CampaignDetailPage({
  params,
}: {
  params: Promise<{ id: string }>;
}) {
  const { id } = use(params);
  const router = useRouter();
  const [campaign, setCampaign] = useState<Campaign | null>(null);
  const [loading, setLoading] = useState(true);
  const [saving, setSaving] = useState(false);
  const [activeTab, setActiveTab] = useState<"overview" | "settings" | "subscribers">("overview");

  useEffect(() => {
    fetchCampaign();
  }, [id]);

  const fetchCampaign = () => {
    fetch(`/api/campaigns/${id}`)
      .then((res) => res.json())
      .then((data) => {
        setCampaign(data);
        setLoading(false);
      })
      .catch(() => setLoading(false));
  };

  const handleSave = async (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    setSaving(true);

    const formData = new FormData(e.currentTarget);
    const updates = {
      name: formData.get("name"),
      headline: formData.get("headline"),
      description: formData.get("description"),
      buttonText: formData.get("buttonText"),
      successMessage: formData.get("successMessage"),
      bgColor: formData.get("bgColor"),
      buttonColor: formData.get("buttonColor"),
      isActive: formData.get("isActive") === "on",
      referralEnabled: formData.get("referralEnabled") === "on",
    };

    try {
      await fetch(`/api/campaigns/${id}`, {
        method: "PUT",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(updates),
      });
      fetchCampaign();
    } catch (error) {
      console.error("Error saving:", error);
    } finally {
      setSaving(false);
    }
  };

  const handleDelete = async () => {
    if (!confirm("Are you sure you want to delete this campaign? This cannot be undone.")) {
      return;
    }

    try {
      await fetch(`/api/campaigns/${id}`, { method: "DELETE" });
      router.push("/campaigns");
    } catch (error) {
      console.error("Error deleting:", error);
    }
  };

  const handleExport = () => {
    window.open(`/api/campaigns/${id}/export`, "_blank");
  };

  if (loading) {
    return (
      <div className="flex items-center justify-center h-64">
        <div className="animate-spin rounded-full h-8 w-8 border-b-2 border-indigo-600"></div>
      </div>
    );
  }

  if (!campaign) {
    return (
      <div className="text-center py-12">
        <h2 className="text-xl font-semibold text-gray-900">Campaign not found</h2>
        <Link href="/campaigns" className="text-indigo-600 hover:underline mt-2 inline-block">
          Back to campaigns
        </Link>
      </div>
    );
  }

  const pageUrl = typeof window !== "undefined"
    ? `${window.location.origin}/w/${campaign.slug}`
    : `/w/${campaign.slug}`;

  return (
    <div className="space-y-6">
      <div className="flex justify-between items-start">
        <div>
          <h1 className="text-2xl font-bold text-gray-900">{campaign.name}</h1>
          <p className="text-gray-500 mt-1">
            <Link
              href={`/w/${campaign.slug}`}
              target="_blank"
              className="text-indigo-600 hover:underline"
            >
              {pageUrl}
            </Link>
          </p>
        </div>
        <div className="flex space-x-2">
          <Button variant="outline" onClick={handleExport}>
            Export CSV
          </Button>
          <Link href={`/w/${campaign.slug}`} target="_blank">
            <Button>View Page</Button>
          </Link>
        </div>
      </div>

      <div className="border-b border-gray-200">
        <nav className="-mb-px flex space-x-8">
          {(["overview", "subscribers", "settings"] as const).map((tab) => (
            <button
              key={tab}
              onClick={() => setActiveTab(tab)}
              className={`py-4 px-1 border-b-2 font-medium text-sm ${
                activeTab === tab
                  ? "border-indigo-500 text-indigo-600"
                  : "border-transparent text-gray-500 hover:text-gray-700 hover:border-gray-300"
              }`}
            >
              {tab.charAt(0).toUpperCase() + tab.slice(1)}
            </button>
          ))}
        </nav>
      </div>

      {activeTab === "overview" && (
        <div className="space-y-6">
          <div className="grid grid-cols-1 md:grid-cols-4 gap-4">
            <Card>
              <CardHeader className="pb-2">
                <CardTitle className="text-sm font-medium text-gray-500">
                  Total Subscribers
                </CardTitle>
              </CardHeader>
              <CardContent>
                <p className="text-3xl font-bold">{campaign.stats.total}</p>
              </CardContent>
            </Card>
            <Card>
              <CardHeader className="pb-2">
                <CardTitle className="text-sm font-medium text-gray-500">
                  Today
                </CardTitle>
              </CardHeader>
              <CardContent>
                <p className="text-3xl font-bold">{campaign.stats.signupsToday}</p>
              </CardContent>
            </Card>
            <Card>
              <CardHeader className="pb-2">
                <CardTitle className="text-sm font-medium text-gray-500">
                  From Referrals
                </CardTitle>
              </CardHeader>
              <CardContent>
                <p className="text-3xl font-bold">{campaign.stats.referrals}</p>
              </CardContent>
            </Card>
            <Card>
              <CardHeader className="pb-2">
                <CardTitle className="text-sm font-medium text-gray-500">
                  Status
                </CardTitle>
              </CardHeader>
              <CardContent>
                <span
                  className={`inline-flex px-3 py-1 text-sm rounded-full ${
                    campaign.isActive
                      ? "bg-green-100 text-green-700"
                      : "bg-gray-100 text-gray-700"
                  }`}
                >
                  {campaign.isActive ? "Active" : "Inactive"}
                </span>
              </CardContent>
            </Card>
          </div>

          <Card>
            <CardHeader>
              <CardTitle>Signups - Last 7 Days</CardTitle>
            </CardHeader>
            <CardContent>
              <div className="h-64">
                <ResponsiveContainer width="100%" height="100%">
                  <BarChart data={campaign.stats.dailySignups}>
                    <XAxis dataKey="date" />
                    <YAxis allowDecimals={false} />
                    <Tooltip />
                    <Bar dataKey="count" fill="#6366f1" radius={[4, 4, 0, 0]} />
                  </BarChart>
                </ResponsiveContainer>
              </div>
            </CardContent>
          </Card>
        </div>
      )}

      {activeTab === "subscribers" && (
        <Card>
          <CardHeader>
            <CardTitle>Subscribers ({campaign.subscribers.length})</CardTitle>
            <CardDescription>
              All people who signed up for your waitlist
            </CardDescription>
          </CardHeader>
          <CardContent>
            {campaign.subscribers.length === 0 ? (
              <p className="text-gray-500 text-center py-8">
                No subscribers yet. Share your waitlist page to get started!
              </p>
            ) : (
              <div className="overflow-x-auto">
                <table className="w-full">
                  <thead>
                    <tr className="border-b text-left">
                      <th className="pb-3 font-medium text-gray-500">#</th>
                      <th className="pb-3 font-medium text-gray-500">Email</th>
                      <th className="pb-3 font-medium text-gray-500">Referral Code</th>
                      <th className="pb-3 font-medium text-gray-500">Referrals</th>
                      <th className="pb-3 font-medium text-gray-500">Signed Up</th>
                    </tr>
                  </thead>
                  <tbody>
                    {campaign.subscribers.map((sub) => (
                      <tr key={sub.id} className="border-b last:border-0">
                        <td className="py-3 text-gray-500">{sub.position}</td>
                        <td className="py-3">{sub.email}</td>
                        <td className="py-3">
                          <code className="bg-gray-100 px-2 py-1 rounded text-sm">
                            {sub.referralCode}
                          </code>
                        </td>
                        <td className="py-3">{sub.referralCount}</td>
                        <td className="py-3 text-gray-500">
                          {new Date(sub.createdAt).toLocaleDateString()}
                        </td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            )}
          </CardContent>
        </Card>
      )}

      {activeTab === "settings" && (
        <Card>
          <CardHeader>
            <CardTitle>Campaign Settings</CardTitle>
            <CardDescription>
              Customize your waitlist landing page
            </CardDescription>
          </CardHeader>
          <CardContent>
            <form onSubmit={handleSave} className="space-y-6">
              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                <div className="space-y-2">
                  <Label htmlFor="name">Campaign Name</Label>
                  <Input
                    id="name"
                    name="name"
                    defaultValue={campaign.name}
                    required
                  />
                </div>
                <div className="space-y-2">
                  <Label htmlFor="headline">Headline</Label>
                  <Input
                    id="headline"
                    name="headline"
                    defaultValue={campaign.headline}
                    required
                  />
                </div>
                <div className="space-y-2 md:col-span-2">
                  <Label htmlFor="description">Description</Label>
                  <textarea
                    id="description"
                    name="description"
                    rows={3}
                    defaultValue={campaign.description || ""}
                    className="flex w-full rounded-lg border border-gray-300 bg-white px-3 py-2 text-sm placeholder:text-gray-500 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-indigo-500"
                  />
                </div>
                <div className="space-y-2">
                  <Label htmlFor="buttonText">Button Text</Label>
                  <Input
                    id="buttonText"
                    name="buttonText"
                    defaultValue={campaign.buttonText}
                  />
                </div>
                <div className="space-y-2">
                  <Label htmlFor="successMessage">Success Message</Label>
                  <Input
                    id="successMessage"
                    name="successMessage"
                    defaultValue={campaign.successMessage}
                  />
                </div>
                <div className="space-y-2">
                  <Label htmlFor="bgColor">Background Color</Label>
                  <div className="flex space-x-2">
                    <Input
                      id="bgColor"
                      name="bgColor"
                      type="color"
                      defaultValue={campaign.bgColor}
                      className="w-16 h-10 p-1"
                    />
                    <Input
                      defaultValue={campaign.bgColor}
                      className="flex-1"
                      readOnly
                    />
                  </div>
                </div>
                <div className="space-y-2">
                  <Label htmlFor="buttonColor">Button Color</Label>
                  <div className="flex space-x-2">
                    <Input
                      id="buttonColor"
                      name="buttonColor"
                      type="color"
                      defaultValue={campaign.buttonColor}
                      className="w-16 h-10 p-1"
                    />
                    <Input
                      defaultValue={campaign.buttonColor}
                      className="flex-1"
                      readOnly
                    />
                  </div>
                </div>
              </div>

              <div className="space-y-4 pt-4 border-t">
                <div className="flex items-center space-x-3">
                  <input
                    type="checkbox"
                    id="isActive"
                    name="isActive"
                    defaultChecked={campaign.isActive}
                    className="h-4 w-4 text-indigo-600 rounded"
                  />
                  <Label htmlFor="isActive">Campaign is active</Label>
                </div>
                <div className="flex items-center space-x-3">
                  <input
                    type="checkbox"
                    id="referralEnabled"
                    name="referralEnabled"
                    defaultChecked={campaign.referralEnabled}
                    className="h-4 w-4 text-indigo-600 rounded"
                  />
                  <Label htmlFor="referralEnabled">Enable referral system</Label>
                </div>
              </div>

              <div className="flex justify-between pt-4 border-t">
                <Button
                  type="button"
                  variant="destructive"
                  onClick={handleDelete}
                >
                  Delete Campaign
                </Button>
                <Button type="submit" disabled={saving}>
                  {saving ? "Saving..." : "Save Changes"}
                </Button>
              </div>
            </form>
          </CardContent>
        </Card>
      )}
    </div>
  );
}
