import Link from 'next/link';
import { Briefcase, Users, TrendUp, CheckCircle } from '@phosphor-icons/react/dist/ssr';

export default function HomePage() {
  return (
    <main className="min-h-screen">
      {/* Navigation */}
      <nav className="fixed top-0 w-full z-50 glass border-b border-white/10">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex items-center justify-between h-16">
            <div className="flex items-center gap-2">
              <div className="w-8 h-8 rounded-lg gradient-primary flex items-center justify-center">
                <span className="text-white font-bold text-lg">T</span>
              </div>
              <span className="text-xl font-bold bg-gradient-to-r from-blue-600 to-purple-600 bg-clip-text text-transparent">
                TalentMesh
              </span>
            </div>

            <div className="flex items-center gap-4">
              <Link
                href="/sign-in"
                className="text-sm font-medium text-gray-700 dark:text-gray-300 hover:text-blue-600 dark:hover:text-blue-400 transition-colors"
              >
                Sign In
              </Link>
              <Link
                href="/sign-up"
                className="px-4 py-2 rounded-lg gradient-primary text-white text-sm font-medium hover:shadow-lg hover:shadow-blue-500/50 transition-all"
              >
                Get Started
              </Link>
            </div>
          </div>
        </div>
      </nav>

      {/* Hero Section */}
      <section className="relative pt-32 pb-20 px-4 overflow-hidden">
        <div className="absolute inset-0 gradient-mesh opacity-30 dark:opacity-20"></div>

        <div className="relative max-w-7xl mx-auto">
          <div className="text-center max-w-4xl mx-auto animate-fade-in">
            <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-blue-50 dark:bg-blue-950/30 border border-blue-200 dark:border-blue-800 mb-8">
              <span className="w-2 h-2 rounded-full bg-blue-500 animate-pulse"></span>
              <span className="text-sm text-blue-700 dark:text-blue-300 font-medium">
                AI-Powered Recruitment Platform
              </span>
            </div>

            <h1 className="text-5xl sm:text-6xl lg:text-7xl font-bold mb-6 leading-tight">
              Connect Top{' '}
              <span className="bg-gradient-to-r from-blue-600 via-purple-600 to-blue-600 bg-clip-text text-transparent">
                Talent
              </span>
              <br />
              with Leading Companies
            </h1>

            <p className="text-xl text-gray-600 dark:text-gray-300 mb-10 leading-relaxed">
              TalentMesh revolutionizes recruitment with AI-powered matching,
              streamlined workflows, and intelligent insights. Find your next
              opportunity or your next hire.
            </p>

            <div className="flex flex-col sm:flex-row items-center justify-center gap-4">
              <Link
                href="/sign-up?type=candidate"
                className="w-full sm:w-auto px-8 py-4 rounded-xl bg-gradient-to-r from-blue-600 to-blue-700 text-white font-semibold text-lg hover:shadow-2xl hover:shadow-blue-500/50 hover:scale-105 transition-all"
              >
                I'm Looking for Jobs
              </Link>
              <Link
                href="/sign-up?type=recruiter"
                className="w-full sm:w-auto px-8 py-4 rounded-xl bg-white dark:bg-gray-800 text-gray-900 dark:text-white font-semibold text-lg border-2 border-gray-200 dark:border-gray-700 hover:border-purple-500 dark:hover:border-purple-500 hover:shadow-xl transition-all"
              >
                I'm Hiring Talent
              </Link>
            </div>
          </div>
        </div>
      </section>

      {/* Stats Section */}
      <section className="py-16 px-4 bg-gray-50 dark:bg-gray-900/50">
        <div className="max-w-7xl mx-auto">
          <div className="grid grid-cols-2 md:grid-cols-4 gap-8">
            {[
              { value: '50K+', label: 'Active Jobs' },
              { value: '100K+', label: 'Candidates' },
              { value: '5K+', label: 'Companies' },
              { value: '95%', label: 'Match Rate' },
            ].map((stat, index) => (
              <div key={index} className="text-center">
                <div className="text-4xl font-bold bg-gradient-to-r from-blue-600 to-purple-600 bg-clip-text text-transparent mb-2">
                  {stat.value}
                </div>
                <div className="text-gray-600 dark:text-gray-400 font-medium">
                  {stat.label}
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Features Section */}
      <section className="py-20 px-4">
        <div className="max-w-7xl mx-auto">
          <div className="text-center mb-16">
            <h2 className="text-4xl font-bold mb-4">
              Why Choose TalentMesh?
            </h2>
            <p className="text-xl text-gray-600 dark:text-gray-400">
              Everything you need for modern recruitment
            </p>
          </div>

          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
            {[
              {
                icon: Briefcase,
                title: 'Smart Job Matching',
                description: 'AI algorithms match candidates with perfect opportunities based on skills, experience, and preferences.',
              },
              {
                icon: Users,
                title: 'Talent Discovery',
                description: 'Recruiters can discover and connect with qualified candidates through advanced search and filters.',
              },
              {
                icon: TrendUp,
                title: 'Real-time Analytics',
                description: 'Track application status, engagement metrics, and recruitment performance in real-time.',
              },
              {
                icon: CheckCircle,
                title: 'Streamlined Process',
                description: 'From application to hire, manage the entire recruitment workflow in one powerful platform.',
              },
              {
                icon: Briefcase,
                title: 'Profile Builder',
                description: 'Create comprehensive profiles showcasing skills, experience, and achievements to stand out.',
              },
              {
                icon: Users,
                title: 'Company Profiles',
                description: 'Build your employer brand with rich company pages that attract top talent.',
              },
            ].map((feature, index) => (
              <div
                key={index}
                className="p-6 rounded-2xl bg-white dark:bg-gray-800 border border-gray-200 dark:border-gray-700 hover:border-blue-500 dark:hover:border-blue-500 hover:shadow-xl transition-all group"
              >
                <div className="w-12 h-12 rounded-xl gradient-primary flex items-center justify-center mb-4 group-hover:scale-110 transition-transform">
                  <feature.icon size={24} weight="duotone" className="text-white" />
                </div>
                <h3 className="text-xl font-bold mb-2 text-gray-900 dark:text-white">
                  {feature.title}
                </h3>
                <p className="text-gray-600 dark:text-gray-400 leading-relaxed">
                  {feature.description}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-20 px-4">
        <div className="max-w-4xl mx-auto">
          <div className="relative p-12 rounded-3xl overflow-hidden">
            <div className="absolute inset-0 gradient-accent opacity-90"></div>
            <div className="relative text-center text-white">
              <h2 className="text-4xl font-bold mb-4">
                Ready to Transform Your Recruitment?
              </h2>
              <p className="text-xl mb-8 text-white/90">
                Join thousands of companies and candidates already using TalentMesh
              </p>
              <Link
                href="/sign-up"
                className="inline-block px-8 py-4 rounded-xl bg-white text-purple-600 font-semibold text-lg hover:shadow-2xl hover:scale-105 transition-all"
              >
                Get Started Free
              </Link>
            </div>
          </div>
        </div>
      </section>

      {/* Footer */}
      <footer className="py-12 px-4 bg-gray-50 dark:bg-gray-900/50 border-t border-gray-200 dark:border-gray-800">
        <div className="max-w-7xl mx-auto text-center">
          <div className="flex items-center justify-center gap-2 mb-4">
            <div className="w-8 h-8 rounded-lg gradient-primary flex items-center justify-center">
              <span className="text-white font-bold text-lg">T</span>
            </div>
            <span className="text-xl font-bold bg-gradient-to-r from-blue-600 to-purple-600 bg-clip-text text-transparent">
              TalentMesh
            </span>
          </div>
          <p className="text-gray-600 dark:text-gray-400">
            © 2026 TalentMesh. AI-Native Recruitment Platform.
          </p>
        </div>
      </footer>
    </main>
  );
}
