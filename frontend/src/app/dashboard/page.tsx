'use client';

import { useState, useEffect } from 'react';
import {
  UserGroupIcon,
  BeakerIcon,
  ChartBarIcon,
  ClockIcon
} from '@heroicons/react/24/outline';
import api from '@/lib/api';

export default function DashboardPage() {
  const [personas, setPersonas] = useState<any[]>([]);
  const [simulations, setSimulations] = useState<any[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    loadData();
  }, []);

  const loadData = async () => {
    try {
      setLoading(true);
      const [personasRes, simulationsRes] = await Promise.all([
        api.listPersonas(),
        api.listSimulations(),
      ]);
      setPersonas(personasRes.agents || []);
      setSimulations(simulationsRes.simulations || []);
    } catch (error) {
      console.error('Failed to load dashboard data:', error);
    } finally {
      setLoading(false);
    }
  };

  const stats = [
    {
      title: 'Total Personas',
      value: personas.length,
      icon: UserGroupIcon,
      color: 'bg-blue-500',
    },
    {
      title: 'Simulations Run',
      value: simulations.length,
      icon: BeakerIcon,
      color: 'bg-green-500',
    },
    {
      title: 'Interviews',
      value: simulations.filter(s => s.type === 'interview').length,
      icon: ChartBarIcon,
      color: 'bg-purple-500',
    },
    {
      title: 'Focus Groups',
      value: simulations.filter(s => s.type === 'focus_group').length,
      icon: ClockIcon,
      color: 'bg-orange-500',
    },
  ];

  const getSimulationTypeBadge = (type: string) => {
    const colors = {
      interview: 'bg-green-100 text-green-800 dark:bg-green-900/20 dark:text-green-400',
      survey: 'bg-purple-100 text-purple-800 dark:bg-purple-900/20 dark:text-purple-400',
      focus_group: 'bg-orange-100 text-orange-800 dark:bg-orange-900/20 dark:text-orange-400',
    };
    return colors[type as keyof typeof colors] || 'bg-gray-100 text-gray-800';
  };

  return (
    <div className="max-w-7xl mx-auto">
      <div className="mb-8">
        <h1 className="text-3xl font-bold text-gray-900 dark:text-white mb-2">
          Dashboard
        </h1>
        <p className="text-gray-600 dark:text-gray-400">
          Overview of your personas and simulations
        </p>
      </div>

      {loading ? (
        <div className="flex justify-center items-center py-12">
          <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-primary-600"></div>
        </div>
      ) : (
        <>
          {/* Stats Grid */}
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 mb-8">
            {stats.map((stat) => (
              <div
                key={stat.title}
                className="bg-white dark:bg-slate-800 rounded-xl shadow-md border border-gray-200 dark:border-slate-700 p-6"
              >
                <div className="flex items-center justify-between">
                  <div>
                    <p className="text-sm text-gray-600 dark:text-gray-400 mb-1">
                      {stat.title}
                    </p>
                    <p className="text-3xl font-bold text-gray-900 dark:text-white">
                      {stat.value}
                    </p>
                  </div>
                  <div className={`p-3 rounded-lg ${stat.color}`}>
                    <stat.icon className="w-6 h-6 text-white" />
                  </div>
                </div>
              </div>
            ))}
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
            {/* Recent Personas */}
            <div className="bg-white dark:bg-slate-800 rounded-xl shadow-md border border-gray-200 dark:border-slate-700 p-6">
              <h2 className="text-xl font-semibold text-gray-900 dark:text-white mb-4">
                Recent Personas
              </h2>
              {personas.length === 0 ? (
                <p className="text-gray-500 dark:text-gray-400 text-center py-8">
                  No personas created yet
                </p>
              ) : (
                <div className="space-y-3">
                  {personas.slice(0, 5).map((persona) => (
                    <div
                      key={persona.name}
                      className="p-3 bg-gray-50 dark:bg-slate-900 rounded-lg border border-gray-200 dark:border-slate-700"
                    >
                      <div className="font-semibold text-gray-900 dark:text-white">
                        {persona.name}
                      </div>
                      {persona.occupation && (
                        <div className="text-sm text-gray-600 dark:text-gray-400">
                          {persona.occupation}
                        </div>
                      )}
                    </div>
                  ))}
                </div>
              )}
            </div>

            {/* Recent Simulations */}
            <div className="bg-white dark:bg-slate-800 rounded-xl shadow-md border border-gray-200 dark:border-slate-700 p-6">
              <h2 className="text-xl font-semibold text-gray-900 dark:text-white mb-4">
                Recent Simulations
              </h2>
              {simulations.length === 0 ? (
                <p className="text-gray-500 dark:text-gray-400 text-center py-8">
                  No simulations run yet
                </p>
              ) : (
                <div className="space-y-3">
                  {simulations.slice(0, 5).map((sim) => (
                    <div
                      key={sim.id}
                      className="p-3 bg-gray-50 dark:bg-slate-900 rounded-lg border border-gray-200 dark:border-slate-700"
                    >
                      <div className="flex justify-between items-start mb-2">
                        <span
                          className={`px-2 py-1 rounded text-xs font-medium ${getSimulationTypeBadge(
                            sim.type
                          )}`}
                        >
                          {sim.type.replace('_', ' ').toUpperCase()}
                        </span>
                        <span className="text-xs text-gray-500 dark:text-gray-400">
                          {new Date(sim.timestamp).toLocaleDateString()}
                        </span>
                      </div>
                      {sim.topic && (
                        <div className="text-sm text-gray-600 dark:text-gray-400">
                          {sim.topic}
                        </div>
                      )}
                    </div>
                  ))}
                </div>
              )}
            </div>
          </div>

          {/* Simulation Types Chart */}
          <div className="mt-6 bg-white dark:bg-slate-800 rounded-xl shadow-md border border-gray-200 dark:border-slate-700 p-6">
            <h2 className="text-xl font-semibold text-gray-900 dark:text-white mb-4">
              Simulation Types
            </h2>
            <div className="grid grid-cols-3 gap-4">
              <div className="text-center">
                <div className="text-3xl font-bold text-green-600 mb-2">
                  {simulations.filter(s => s.type === 'interview').length}
                </div>
                <div className="text-sm text-gray-600 dark:text-gray-400">
                  Interviews
                </div>
              </div>
              <div className="text-center">
                <div className="text-3xl font-bold text-purple-600 mb-2">
                  {simulations.filter(s => s.type === 'survey').length}
                </div>
                <div className="text-sm text-gray-600 dark:text-gray-400">
                  Surveys
                </div>
              </div>
              <div className="text-center">
                <div className="text-3xl font-bold text-orange-600 mb-2">
                  {simulations.filter(s => s.type === 'focus_group').length}
                </div>
                <div className="text-sm text-gray-600 dark:text-gray-400">
                  Focus Groups
                </div>
              </div>
            </div>
          </div>
        </>
      )}
    </div>
  );
}
