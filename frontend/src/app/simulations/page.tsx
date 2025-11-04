'use client';

import Link from 'next/link';
import { useEffect, useState } from 'react';
import {
  ChatBubbleBottomCenterTextIcon,
  ClipboardDocumentListIcon,
  UsersIcon
} from '@heroicons/react/24/outline';
import api from '@/lib/api';

export default function SimulationsPage() {
  const [simulations, setSimulations] = useState<any[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    loadSimulations();
  }, []);

  const loadSimulations = async () => {
    try {
      setLoading(true);
      const response = await api.listSimulations();
      setSimulations(response.simulations || []);
    } catch (error) {
      console.error('Failed to load simulations:', error);
    } finally {
      setLoading(false);
    }
  };

  const simulationTypes = [
    {
      title: 'Interview',
      description: 'Conduct one-on-one interviews with personas',
      icon: ChatBubbleBottomCenterTextIcon,
      href: '/simulations/interview',
      color: 'bg-green-500',
    },
    {
      title: 'Survey',
      description: 'Collect responses from multiple personas',
      icon: ClipboardDocumentListIcon,
      href: '/simulations/survey',
      color: 'bg-purple-500',
    },
    {
      title: 'Focus Group',
      description: 'Facilitate group discussions',
      icon: UsersIcon,
      href: '/simulations/focus-group',
      color: 'bg-orange-500',
    },
  ];

  return (
    <div className="max-w-7xl mx-auto">
      <div className="mb-8">
        <h1 className="text-3xl font-bold text-gray-900 dark:text-white mb-2">
          Simulations
        </h1>
        <p className="text-gray-600 dark:text-gray-400">
          Choose a simulation type to get started
        </p>
      </div>

      {/* Simulation Types */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-12">
        {simulationTypes.map((type) => (
          <Link
            key={type.title}
            href={type.href}
            className="block p-6 bg-white dark:bg-slate-800 rounded-xl shadow-md hover:shadow-lg transition-shadow border border-gray-200 dark:border-slate-700"
          >
            <div className={`w-12 h-12 rounded-lg ${type.color} flex items-center justify-center mb-4`}>
              <type.icon className="w-6 h-6 text-white" />
            </div>
            <h3 className="text-xl font-semibold text-gray-900 dark:text-white mb-2">
              {type.title}
            </h3>
            <p className="text-gray-600 dark:text-gray-400">
              {type.description}
            </p>
          </Link>
        ))}
      </div>

      {/* Recent Simulations */}
      <div className="bg-white dark:bg-slate-800 rounded-xl shadow-md border border-gray-200 dark:border-slate-700 p-6">
        <h2 className="text-2xl font-bold text-gray-900 dark:text-white mb-4">
          Recent Simulations
        </h2>

        {loading ? (
          <div className="flex justify-center py-8">
            <div className="animate-spin rounded-full h-8 w-8 border-b-2 border-primary-600"></div>
          </div>
        ) : simulations.length === 0 ? (
          <p className="text-gray-500 dark:text-gray-400 text-center py-8">
            No simulations yet. Create your first simulation above!
          </p>
        ) : (
          <div className="space-y-3">
            {simulations.slice(0, 10).map((sim) => (
              <div
                key={sim.id}
                className="p-4 bg-gray-50 dark:bg-slate-900 rounded-lg border border-gray-200 dark:border-slate-700"
              >
                <div className="flex justify-between items-start">
                  <div>
                    <h4 className="font-semibold text-gray-900 dark:text-white">
                      {sim.type.replace('_', ' ').toUpperCase()}
                    </h4>
                    <p className="text-sm text-gray-600 dark:text-gray-400">
                      {new Date(sim.timestamp).toLocaleString()}
                    </p>
                  </div>
                  <span className="px-3 py-1 bg-primary-100 dark:bg-primary-900/20 text-primary-700 dark:text-primary-400 rounded-full text-xs font-medium">
                    Completed
                  </span>
                </div>
              </div>
            ))}
          </div>
        )}
      </div>
    </div>
  );
}
