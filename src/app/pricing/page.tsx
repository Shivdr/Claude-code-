import Link from "next/link";

const plans = [
  {
    name: "Starter",
    price: "Free",
    period: "forever",
    description: "Perfect for side projects and testing",
    features: [
      "1 waitlist campaign",
      "Up to 100 subscribers",
      "Basic analytics",
      "Referral system",
      "Email notifications",
      "WaitlistPro branding",
    ],
    cta: "Get Started",
    ctaLink: "/register",
    popular: false,
  },
  {
    name: "Pro",
    price: "$19",
    period: "/month",
    description: "For growing startups and launches",
    features: [
      "Unlimited campaigns",
      "Up to 10,000 subscribers",
      "Advanced analytics",
      "Referral system",
      "Custom branding",
      "CSV export",
      "Priority support",
      "Remove WaitlistPro branding",
    ],
    cta: "Start Free Trial",
    ctaLink: "/register?plan=pro",
    popular: true,
  },
  {
    name: "Business",
    price: "$79",
    period: "/month",
    description: "For teams and enterprises",
    features: [
      "Everything in Pro",
      "Unlimited subscribers",
      "API access",
      "Webhook integrations",
      "Team collaboration",
      "Custom domain",
      "Dedicated support",
      "SLA guarantee",
    ],
    cta: "Contact Sales",
    ctaLink: "/register?plan=business",
    popular: false,
  },
];

export default function PricingPage() {
  return (
    <div className="min-h-screen bg-gradient-to-b from-gray-900 to-gray-800">
      {/* Navigation */}
      <nav className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-6">
        <div className="flex justify-between items-center">
          <Link href="/" className="text-2xl font-bold text-white">
            WaitlistPro
          </Link>
          <div className="flex items-center space-x-6">
            <Link href="/pricing" className="text-white font-medium">
              Pricing
            </Link>
            <Link href="/login" className="text-gray-300 hover:text-white">
              Sign in
            </Link>
            <Link
              href="/register"
              className="bg-indigo-600 text-white px-4 py-2 rounded-lg hover:bg-indigo-700 transition-colors"
            >
              Get Started
            </Link>
          </div>
        </div>
      </nav>

      {/* Pricing Section */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-20">
        <div className="text-center mb-16">
          <h1 className="text-4xl md:text-5xl font-bold text-white mb-4">
            Simple, transparent pricing
          </h1>
          <p className="text-xl text-gray-300 max-w-2xl mx-auto">
            Start for free, upgrade when you&apos;re ready. No hidden fees, cancel anytime.
          </p>
        </div>

        <div className="grid md:grid-cols-3 gap-8 max-w-5xl mx-auto">
          {plans.map((plan) => (
            <div
              key={plan.name}
              className={`relative rounded-2xl p-8 ${
                plan.popular
                  ? "bg-indigo-600 border-2 border-indigo-400"
                  : "bg-gray-800/50 border border-gray-700"
              }`}
            >
              {plan.popular && (
                <div className="absolute -top-4 left-1/2 -translate-x-1/2">
                  <span className="bg-indigo-400 text-indigo-900 text-sm font-semibold px-3 py-1 rounded-full">
                    Most Popular
                  </span>
                </div>
              )}

              <div className="text-center mb-6">
                <h3
                  className={`text-xl font-semibold mb-2 ${
                    plan.popular ? "text-white" : "text-white"
                  }`}
                >
                  {plan.name}
                </h3>
                <div className="flex items-baseline justify-center">
                  <span
                    className={`text-4xl font-bold ${
                      plan.popular ? "text-white" : "text-white"
                    }`}
                  >
                    {plan.price}
                  </span>
                  <span
                    className={`ml-1 ${
                      plan.popular ? "text-indigo-200" : "text-gray-400"
                    }`}
                  >
                    {plan.period}
                  </span>
                </div>
                <p
                  className={`mt-2 text-sm ${
                    plan.popular ? "text-indigo-200" : "text-gray-400"
                  }`}
                >
                  {plan.description}
                </p>
              </div>

              <ul className="space-y-3 mb-8">
                {plan.features.map((feature) => (
                  <li key={feature} className="flex items-start">
                    <svg
                      className={`w-5 h-5 mr-2 flex-shrink-0 ${
                        plan.popular ? "text-indigo-200" : "text-indigo-400"
                      }`}
                      fill="none"
                      stroke="currentColor"
                      viewBox="0 0 24 24"
                    >
                      <path
                        strokeLinecap="round"
                        strokeLinejoin="round"
                        strokeWidth={2}
                        d="M5 13l4 4L19 7"
                      />
                    </svg>
                    <span
                      className={
                        plan.popular ? "text-indigo-100" : "text-gray-300"
                      }
                    >
                      {feature}
                    </span>
                  </li>
                ))}
              </ul>

              <Link
                href={plan.ctaLink}
                className={`block w-full text-center py-3 rounded-lg font-semibold transition-colors ${
                  plan.popular
                    ? "bg-white text-indigo-600 hover:bg-gray-100"
                    : "bg-indigo-600 text-white hover:bg-indigo-700"
                }`}
              >
                {plan.cta}
              </Link>
            </div>
          ))}
        </div>
      </section>

      {/* FAQ Section */}
      <section className="max-w-3xl mx-auto px-4 sm:px-6 lg:px-8 py-20">
        <h2 className="text-3xl font-bold text-white text-center mb-12">
          Frequently asked questions
        </h2>
        <div className="space-y-6">
          <div className="bg-gray-800/50 rounded-xl p-6 border border-gray-700">
            <h3 className="text-lg font-semibold text-white mb-2">
              Can I upgrade or downgrade at any time?
            </h3>
            <p className="text-gray-400">
              Yes! You can upgrade, downgrade, or cancel your plan at any time.
              Changes take effect immediately, and we&apos;ll prorate any charges.
            </p>
          </div>
          <div className="bg-gray-800/50 rounded-xl p-6 border border-gray-700">
            <h3 className="text-lg font-semibold text-white mb-2">
              What happens if I exceed my subscriber limit?
            </h3>
            <p className="text-gray-400">
              We&apos;ll notify you when you&apos;re close to your limit. If you exceed it,
              new subscribers will be queued until you upgrade or export existing ones.
            </p>
          </div>
          <div className="bg-gray-800/50 rounded-xl p-6 border border-gray-700">
            <h3 className="text-lg font-semibold text-white mb-2">
              Do you offer refunds?
            </h3>
            <p className="text-gray-400">
              Yes, we offer a 30-day money-back guarantee. If you&apos;re not satisfied,
              contact us for a full refund.
            </p>
          </div>
          <div className="bg-gray-800/50 rounded-xl p-6 border border-gray-700">
            <h3 className="text-lg font-semibold text-white mb-2">
              Can I use my own domain?
            </h3>
            <p className="text-gray-400">
              Custom domains are available on the Business plan. You can point your
              own domain to your waitlist pages for a fully branded experience.
            </p>
          </div>
        </div>
      </section>

      {/* Footer */}
      <footer className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12 border-t border-gray-700">
        <div className="flex flex-col md:flex-row justify-between items-center">
          <div className="text-gray-400 mb-4 md:mb-0">
            © 2024 WaitlistPro. All rights reserved.
          </div>
          <div className="flex space-x-6">
            <Link href="/pricing" className="text-gray-400 hover:text-white">
              Pricing
            </Link>
            <Link href="/login" className="text-gray-400 hover:text-white">
              Sign in
            </Link>
            <Link href="/register" className="text-gray-400 hover:text-white">
              Get Started
            </Link>
          </div>
        </div>
      </footer>
    </div>
  );
}
