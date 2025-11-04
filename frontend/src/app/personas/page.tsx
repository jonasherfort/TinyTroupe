'use client';

import { useState, useEffect } from 'react';
import { PlusIcon, SparklesIcon } from '@heroicons/react/24/outline';
import api from '@/lib/api';
import PersonaCard from '@/components/PersonaCard';
import CreatePersonaModal from '@/components/CreatePersonaModal';
import GeneratePersonasModal from '@/components/GeneratePersonasModal';
import type { TinyPerson } from '@/types';

export default function PersonasPage() {
  const [personas, setPersonas] = useState<TinyPerson[]>([]);
  const [loading, setLoading] = useState(true);
  const [showCreateModal, setShowCreateModal] = useState(false);
  const [showGenerateModal, setShowGenerateModal] = useState(false);

  useEffect(() => {
    loadPersonas();
  }, []);

  const loadPersonas = async () => {
    try {
      setLoading(true);
      const response = await api.listPersonas();
      setPersonas(response.agents || []);
    } catch (error) {
      console.error('Failed to load personas:', error);
    } finally {
      setLoading(false);
    }
  };

  const handlePersonaCreated = () => {
    setShowCreateModal(false);
    loadPersonas();
  };

  const handlePersonasGenerated = () => {
    setShowGenerateModal(false);
    loadPersonas();
  };

  const handleDeletePersona = async (name: string) => {
    try {
      await api.deletePersona(name);
      loadPersonas();
    } catch (error) {
      console.error('Failed to delete persona:', error);
    }
  };

  return (
    <div className="max-w-7xl mx-auto">
      <div className="flex justify-between items-center mb-8">
        <div>
          <h1 className="text-3xl font-bold text-gray-900 dark:text-white">
            Personas
          </h1>
          <p className="text-gray-600 dark:text-gray-400 mt-2">
            Create and manage AI personas for your simulations
          </p>
        </div>
        <div className="flex gap-3">
          <button
            onClick={() => setShowGenerateModal(true)}
            className="flex items-center gap-2 px-4 py-2 bg-purple-600 text-white rounded-lg hover:bg-purple-700 transition-colors font-medium"
          >
            <SparklesIcon className="w-5 h-5" />
            Generate Batch
          </button>
          <button
            onClick={() => setShowCreateModal(true)}
            className="flex items-center gap-2 px-4 py-2 bg-primary-600 text-white rounded-lg hover:bg-primary-700 transition-colors font-medium"
          >
            <PlusIcon className="w-5 h-5" />
            Create Persona
          </button>
        </div>
      </div>

      {loading ? (
        <div className="flex justify-center items-center py-12">
          <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-primary-600"></div>
        </div>
      ) : personas.length === 0 ? (
        <div className="text-center py-12 bg-white dark:bg-slate-800 rounded-xl border border-gray-200 dark:border-slate-700">
          <UserGroupIcon className="w-16 h-16 mx-auto text-gray-400 mb-4" />
          <h3 className="text-xl font-semibold text-gray-900 dark:text-white mb-2">
            No personas yet
          </h3>
          <p className="text-gray-600 dark:text-gray-400 mb-6">
            Create your first persona to get started with simulations
          </p>
          <button
            onClick={() => setShowCreateModal(true)}
            className="inline-flex items-center gap-2 px-6 py-3 bg-primary-600 text-white rounded-lg hover:bg-primary-700 transition-colors font-medium"
          >
            <PlusIcon className="w-5 h-5" />
            Create Persona
          </button>
        </div>
      ) : (
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {personas.map((persona) => (
            <PersonaCard
              key={persona.name}
              persona={persona}
              onDelete={handleDeletePersona}
            />
          ))}
        </div>
      )}

      {showCreateModal && (
        <CreatePersonaModal
          onClose={() => setShowCreateModal(false)}
          onSuccess={handlePersonaCreated}
        />
      )}

      {showGenerateModal && (
        <GeneratePersonasModal
          onClose={() => setShowGenerateModal(false)}
          onSuccess={handlePersonasGenerated}
        />
      )}
    </div>
  );
}

function UserGroupIcon({ className }: { className?: string }) {
  return (
    <svg className={className} fill="none" viewBox="0 0 24 24" stroke="currentColor">
      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17 20h5v-2a3 3 0 00-5.356-1.857M17 20H7m10 0v-2c0-.656-.126-1.283-.356-1.857M7 20H2v-2a3 3 0 015.356-1.857M7 20v-2c0-.656.126-1.283.356-1.857m0 0a5.002 5.002 0 019.288 0M15 7a3 3 0 11-6 0 3 3 0 016 0zm6 3a2 2 0 11-4 0 2 2 0 014 0zM7 10a2 2 0 11-4 0 2 2 0 014 0z" />
    </svg>
  );
}
