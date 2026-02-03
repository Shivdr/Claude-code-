import Link from "next/link";

export default function Home() {
  return (
    <div className="min-h-screen bg-gradient-to-b from-gray-900 to-gray-800">
      {/* Navigation */}
      <nav className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-6">
        <div className="flex justify-between items-center">
          <div className="text-2xl font-bold text-white">WaitlistPro</div>
          <div className="flex items-center space-x-6">
            <Link href="/pricing" className="text-gray-300 hover:text-white">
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

      {/* Hero Section */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-20 text-center">
        <h1 className="text-5xl md:text-7xl font-bold text-white mb-6">
          Build Viral Waitlists
          <br />
          <span className="text-indigo-400">in Minutes</span>
        </h1>
        <p className="text-xl text-gray-300 max-w-2xl mx-auto mb-10">
          Create beautiful waitlist landing pages with built-in referral systems.
          Grow your audience before you launch with the power of viral loops.
        </p>
        <div className="flex flex-col sm:flex-row items-center justify-center gap-4">
          <Link
            href="/register"
            className="bg-indigo-600 text-white px-8 py-4 rounded-lg text-lg font-semibold hover:bg-indigo-700 transition-colors"
          >
            Start Free Trial
          </Link>
          <Link
            href="#features"
            className="text-gray-300 px-8 py-4 rounded-lg text-lg font-semibold hover:text-white transition-colors"
          >
            See Features
          </Link>
        </div>
      </section>

      {/* Features Section */}
      <section id="features" className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-20">
        <h2 className="text-3xl font-bold text-white text-center mb-12">
          Everything you need to launch
        </h2>
        <div className="grid md:grid-cols-3 gap-8">
          <div className="bg-gray-800/50 p-8 rounded-2xl border border-gray-700">
            <div className="w-12 h-12 bg-indigo-600/20 rounded-xl flex items-center justify-center text-2xl mb-4">
              🎨
            </div>
            <h3 className="text-xl font-semibold text-white mb-2">
              Beautiful Pages
            </h3>
            <p className="text-gray-400">
              Create stunning waitlist pages in minutes. Customize colors, text, and branding to match your vision.
            </p>
          </div>
          <div className="bg-gray-800/50 p-8 rounded-2xl border border-gray-700">
            <div className="w-12 h-12 bg-indigo-600/20 rounded-xl flex items-center justify-center text-2xl mb-4">
              🚀
            </div>
            <h3 className="text-xl font-semibold text-white mb-2">
              Viral Referrals
            </h3>
            <p className="text-gray-400">
              Built-in referral system that encourages sharing. Watch your waitlist grow exponentially.
            </p>
          </div>
          <div className="bg-gray-800/50 p-8 rounded-2xl border border-gray-700">
            <div className="w-12 h-12 bg-indigo-600/20 rounded-xl flex items-center justify-center text-2xl mb-4">
              📊
            </div>
            <h3 className="text-xl font-semibold text-white mb-2">
              Analytics Dashboard
            </h3>
            <p className="text-gray-400">
              Track signups, referrals, and growth in real-time. Export your data anytime.
            </p>
          </div>
          <div className="bg-gray-800/50 p-8 rounded-2xl border border-gray-700">
            <div className="w-12 h-12 bg-indigo-600/20 rounded-xl flex items-center justify-center text-2xl mb-4">
              ⚡
            </div>
            <h3 className="text-xl font-semibold text-white mb-2">
              Lightning Fast
            </h3>
            <p className="text-gray-400">
              Optimized for speed. Your waitlist pages load instantly, maximizing conversions.
            </p>
          </div>
          <div className="bg-gray-800/50 p-8 rounded-2xl border border-gray-700">
            <div className="w-12 h-12 bg-indigo-600/20 rounded-xl flex items-center justify-center text-2xl mb-4">
              🔗
            </div>
            <h3 className="text-xl font-semibold text-white mb-2">
              API Access
            </h3>
            <p className="text-gray-400">
              Integrate with your existing tools. Connect to email providers, CRMs, and more.
            </p>
          </div>
          <div className="bg-gray-800/50 p-8 rounded-2xl border border-gray-700">
            <div className="w-12 h-12 bg-indigo-600/20 rounded-xl flex items-center justify-center text-2xl mb-4">
              🔒
            </div>
            <h3 className="text-xl font-semibold text-white mb-2">
              GDPR Compliant
            </h3>
            <p className="text-gray-400">
              Built with privacy in mind. Collect and manage subscriber data responsibly.
            </p>
          </div>
        </div>
      </section>

      {/* Social Proof */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-20">
        <div className="bg-gradient-to-r from-indigo-600 to-purple-600 rounded-3xl p-12 text-center">
          <h2 className="text-3xl font-bold text-white mb-4">
            Join thousands of makers building in public
          </h2>
          <p className="text-xl text-indigo-100 mb-8">
            Start collecting emails today. No credit card required.
          </p>
          <Link
            href="/register"
            className="inline-block bg-white text-indigo-600 px-8 py-4 rounded-lg text-lg font-semibold hover:bg-gray-100 transition-colors"
          >
            Create Your Waitlist
          </Link>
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
