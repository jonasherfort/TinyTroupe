'use client';

import { useState, useEffect } from 'react';
import { PlayIcon } from '@heroicons/react/24/outline';
import api from '@/lib/api';
import type { TinyPerson } from '@/types';

export default function FocusGroupPage() {
  const [personas, setPersonas] = useState<TinyPerson[]>([]);
  const [selectedPersonas, setSelectedPersonas] = useState<string[]>([]);
  const [topic, setTopic] = useState('');
  const [duration, setDuration] = useState(5);
  const [loading, setLoading] = useState(false);
  const [results, setResults] = useState<any>(null);

  useEffect(() => {
    loadPersonas();
  }, []);

  const loadPersonas = async () => {
    try {
      const response = await api.listPersonas();
      setPersonas(response.agents || []);
    } catch (error) {
      console.error('Failed to load personas:', error);
    }
  };

  const togglePersona = (name: string) => {
    setSelectedPersonas(prev =>
      prev.includes(name)
        ? prev.filter(p => p !== name)
        : [...prev, name]
    );
  };

  const runFocusGroup = async () => {
    if (selectedPersonas.length < 2) {
      alert('Please select at least 2 personas for a focus group');
      return;
    }

    if (!topic.trim()) {
      alert('Please enter a discussion topic');
      return;
    }

    setLoading(true);
    try {
      const response = await api.runFocusGroup(selectedPersonas, topic, duration);
      setResults(response);
    } catch (error) {
      console.error('Failed to run focus group:', error);
      alert('Failed to run focus group. Please try again.');
    } finally {
      setLoading(false);
    }
  };

  const resetFocusGroup = () => {
    setResults(null);
    setTopic('');
    setSelectedPersonas([]);
    setDuration(5);
  };

  return (
    <div className="max-w-6xl mx-auto">
      <div className="mb-8">
        <h1 className="text-3xl font-bold text-gray-900 dark:text-white mb-2">
          Focus Group Simulation
        </h1>
        <p className="text-gray-600 dark:text-gray-400">
          Facilitate a group discussion with multiple personas
        </p>
      </div>

      {!results ? (
        <div className="space-y-6">
          {/* Select Personas */}
          <div className="bg-white dark:bg-slate-800 rounded-xl shadow-md border border-gray-200 dark:border-slate-700 p-6">
            <h2 className="text-xl font-semibold text-gray-900 dark:text-white mb-4">
              Select Participants ({selectedPersonas.length} selected)
            </h2>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-3">
              {personas.map((persona) => (
                <label
                  key={persona.name}
                  className="flex items-center gap-3 p-3 border border-gray-200 dark:border-slate-700 rounded-lg hover:bg-gray-50 dark:hover:bg-slate-900 cursor-pointer"
                >
                  <input
                    type="checkbox"
                    checked={selectedPersonas.includes(persona.name)}
                    onChange={() => togglePersona(persona.name)}
                    className="w-5 h-5 text-primary-600 focus:ring-primary-500"
                  />
                  <div>
                    <div className="font-medium text-gray-900 dark:text-white">
                      {persona.name}
                    </div>
                    {persona.occupation && (
                      <div className="text-sm text-gray-500 dark:text-gray-400">
                        {persona.occupation}
                      </div>
                    )}
                  </div>
                </label>
              ))}
            </div>
          </div>

          {/* Discussion Topic */}
          <div className="bg-white dark:bg-slate-800 rounded-xl shadow-md border border-gray-200 dark:border-slate-700 p-6">
            <h2 className="text-xl font-semibold text-gray-900 dark:text-white mb-4">
              Discussion Topic
            </h2>
            <textarea
              value={topic}
              onChange={(e) => setTopic(e.target.value)}
              placeholder="Enter the topic for discussion..."
              className="w-full px-4 py-2 border border-gray-300 dark:border-slate-600 rounded-lg bg-white dark:bg-slate-900 text-gray-900 dark:text-white focus:ring-2 focus:ring-primary-500"
              rows={4}
            />
          </div>

          {/* Duration */}
          <div className="bg-white dark:bg-slate-800 rounded-xl shadow-md border border-gray-200 dark:border-slate-700 p-6">
            <h2 className="text-xl font-semibold text-gray-900 dark:text-white mb-4">
              Duration (conversation turns)
            </h2>
            <input
              type="number"
              min="1"
              max="20"
              value={duration}
              onChange={(e) => setDuration(parseInt(e.target.value) || 5)}
              className="w-full px-4 py-2 border border-gray-300 dark:border-slate-600 rounded-lg bg-white dark:bg-slate-900 text-gray-900 dark:text-white focus:ring-2 focus:ring-primary-500"
            />
          </div>

          {/* Run Button */}
          <div className="flex justify-center">
            <button
              onClick={runFocusGroup}
              disabled={loading}
              className="flex items-center gap-2 px-8 py-3 bg-orange-600 text-white rounded-lg hover:bg-orange-700 transition-colors font-medium disabled:opacity-50 disabled:cursor-not-allowed"
            >
              <PlayIcon className="w-5 h-5" />
              {loading ? 'Running Focus Group...' : 'Start Focus Group'}
            </button>
          </div>
        </div>
      ) : (
        <div className="space-y-6">
          {/* Results */}
          <div className="bg-white dark:bg-slate-800 rounded-xl shadow-md border border-gray-200 dark:border-slate-700 p-6">
            <div className="flex justify-between items-center mb-6">
              <h2 className="text-xl font-semibold text-gray-900 dark:text-white">
                Focus Group Transcript
              </h2>
              <button
                onClick={resetFocusGroup}
                className="px-4 py-2 bg-primary-600 text-white rounded-lg hover:bg-primary-700 transition-colors"
              >
                New Focus Group
              </button>
            </div>

            {results.transcript && results.transcript.length > 0 ? (
              <div className="space-y-4">
                {results.transcript.map((message: any, index: number) => (
                  <div
                    key={index}
                    className="p-4 bg-gray-50 dark:bg-slate-900 rounded-lg border border-gray-200 dark:border-slate-700"
                  >
                    <div className="flex items-center gap-2 mb-2">
                      <span className="font-semibold text-primary-600 dark:text-primary-400">
                        {message.speaker}
                      </span>
                      <span className="text-xs text-gray-500 dark:text-gray-400">
                        {new Date(message.timestamp).toLocaleTimeString()}
                      </span>
                    </div>
                    <p className="text-gray-900 dark:text-white">
                      {message.content}
                    </p>
                  </div>
                ))}
              </div>
            ) : (
              <p className="text-gray-500 dark:text-gray-400 text-center py-8">
                No transcript available. The participants may not have engaged in the discussion.
              </p>
            )}
          </div>
        </div>
      )}
    </div>
  );
}
