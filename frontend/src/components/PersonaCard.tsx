'use client';

import { TrashIcon, UserCircleIcon } from '@heroicons/react/24/outline';
import type { TinyPerson } from '@/types';

interface PersonaCardProps {
  persona: TinyPerson;
  onDelete: (name: string) => void;
}

export default function PersonaCard({ persona, onDelete }: PersonaCardProps) {
  const handleDelete = () => {
    if (confirm(`Are you sure you want to delete ${persona.name}?`)) {
      onDelete(persona.name);
    }
  };

  return (
    <div className="bg-white dark:bg-slate-800 rounded-xl shadow-md border border-gray-200 dark:border-slate-700 p-6 hover:shadow-lg transition-shadow">
      <div className="flex items-start justify-between mb-4">
        <div className="flex items-center gap-3">
          <div className="w-12 h-12 bg-primary-100 dark:bg-primary-900/20 rounded-full flex items-center justify-center">
            <UserCircleIcon className="w-8 h-8 text-primary-600 dark:text-primary-400" />
          </div>
          <div>
            <h3 className="text-lg font-semibold text-gray-900 dark:text-white">
              {persona.name}
            </h3>
            {persona.age && (
              <p className="text-sm text-gray-500 dark:text-gray-400">
                Age {persona.age}
              </p>
            )}
          </div>
        </div>
        <button
          onClick={handleDelete}
          className="p-2 text-gray-400 hover:text-red-600 transition-colors"
          title="Delete persona"
        >
          <TrashIcon className="w-5 h-5" />
        </button>
      </div>

      <div className="space-y-2">
        {persona.occupation && (
          <div>
            <span className="text-sm font-medium text-gray-700 dark:text-gray-300">
              Occupation:
            </span>
            <p className="text-sm text-gray-600 dark:text-gray-400">
              {persona.occupation}
            </p>
          </div>
        )}

        {persona.nationality && (
          <div>
            <span className="text-sm font-medium text-gray-700 dark:text-gray-300">
              Nationality:
            </span>
            <p className="text-sm text-gray-600 dark:text-gray-400">
              {persona.nationality}
            </p>
          </div>
        )}

        {persona.personality && (
          <div>
            <span className="text-sm font-medium text-gray-700 dark:text-gray-300">
              Personality:
            </span>
            <p className="text-sm text-gray-600 dark:text-gray-400">
              {persona.personality}
            </p>
          </div>
        )}

        {persona.interests && persona.interests.length > 0 && (
          <div>
            <span className="text-sm font-medium text-gray-700 dark:text-gray-300">
              Interests:
            </span>
            <div className="flex flex-wrap gap-1 mt-1">
              {persona.interests.map((interest, idx) => (
                <span
                  key={idx}
                  className="px-2 py-1 bg-primary-50 dark:bg-primary-900/20 text-primary-700 dark:text-primary-400 rounded text-xs"
                >
                  {interest}
                </span>
              ))}
            </div>
          </div>
        )}
      </div>
    </div>
  );
}
