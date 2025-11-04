import Link from 'next/link';
import {
  UserGroupIcon,
  ChatBubbleBottomCenterTextIcon,
  ClipboardDocumentListIcon,
  UsersIcon
} from '@heroicons/react/24/outline';

export default function Home() {
  const features = [
    {
      title: 'Manage Personas',
      description: 'Create and manage AI personas with unique characteristics, backgrounds, and personalities.',
      icon: UserGroupIcon,
      href: '/personas',
      color: 'bg-blue-500',
    },
    {
      title: 'Run Interviews',
      description: 'Conduct one-on-one interviews with personas to gather insights and opinions.',
      icon: ChatBubbleBottomCenterTextIcon,
      href: '/simulations/interview',
      color: 'bg-green-500',
    },
    {
      title: 'Create Surveys',
      description: 'Design and deploy surveys across multiple personas to collect data.',
      icon: ClipboardDocumentListIcon,
      href: '/simulations/survey',
      color: 'bg-purple-500',
    },
    {
      title: 'Focus Groups',
      description: 'Facilitate group discussions and observe emergent conversations between personas.',
      icon: UsersIcon,
      href: '/simulations/focus-group',
      color: 'bg-orange-500',
    },
  ];

  return (
    <div className="max-w-7xl mx-auto">
      {/* Hero Section */}
      <div className="text-center py-12">
        <h1 className="text-5xl font-bold text-gray-900 dark:text-white mb-4">
          Welcome to TinyTroupe
        </h1>
        <p className="text-xl text-gray-600 dark:text-gray-300 mb-8 max-w-3xl mx-auto">
          Harness the power of AI-driven personas to gain business insights through
          simulated interviews, surveys, and focus groups.
        </p>
        <div className="flex gap-4 justify-center">
          <Link
            href="/personas"
            className="px-6 py-3 bg-primary-600 text-white rounded-lg hover:bg-primary-700 transition-colors font-medium"
          >
            Get Started
          </Link>
          <Link
            href="/dashboard"
            className="px-6 py-3 bg-white dark:bg-slate-800 text-gray-900 dark:text-white rounded-lg hover:bg-gray-50 dark:hover:bg-slate-700 transition-colors font-medium border border-gray-300 dark:border-slate-600"
          >
            View Dashboard
          </Link>
        </div>
      </div>

      {/* Features Grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-6 mt-12">
        {features.map((feature) => (
          <Link
            key={feature.title}
            href={feature.href}
            className="block p-6 bg-white dark:bg-slate-800 rounded-xl shadow-lg hover:shadow-xl transition-shadow border border-gray-200 dark:border-slate-700"
          >
            <div className="flex items-start gap-4">
              <div className={`p-3 rounded-lg ${feature.color}`}>
                <feature.icon className="w-6 h-6 text-white" />
              </div>
              <div>
                <h3 className="text-xl font-semibold text-gray-900 dark:text-white mb-2">
                  {feature.title}
                </h3>
                <p className="text-gray-600 dark:text-gray-300">
                  {feature.description}
                </p>
              </div>
            </div>
          </Link>
        ))}
      </div>

      {/* Quick Stats */}
      <div className="mt-12 bg-white dark:bg-slate-800 rounded-xl shadow-lg p-8 border border-gray-200 dark:border-slate-700">
        <h2 className="text-2xl font-bold text-gray-900 dark:text-white mb-6">
          Why TinyTroupe?
        </h2>
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          <div className="text-center">
            <div className="text-4xl font-bold text-primary-600 mb-2">Fast</div>
            <p className="text-gray-600 dark:text-gray-300">
              Run simulations in minutes instead of weeks
            </p>
          </div>
          <div className="text-center">
            <div className="text-4xl font-bold text-primary-600 mb-2">Scalable</div>
            <p className="text-gray-600 dark:text-gray-300">
              Test with dozens of personas simultaneously
            </p>
          </div>
          <div className="text-center">
            <div className="text-4xl font-bold text-primary-600 mb-2">Insightful</div>
            <p className="text-gray-600 dark:text-gray-300">
              Discover patterns and trends in responses
            </p>
          </div>
        </div>
      </div>
    </div>
  );
}
