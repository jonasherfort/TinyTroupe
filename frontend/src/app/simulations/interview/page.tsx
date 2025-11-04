'use client';

import { useState, useEffect } from 'react';
import { PlusIcon, PlayIcon, TrashIcon } from '@heroicons/react/24/outline';
import api from '@/lib/api';
import type { TinyPerson } from '@/types';

export default function InterviewPage() {
  const [personas, setPersonas] = useState<TinyPerson[]>([]);
  const [selectedPersona, setSelectedPersona] = useState<string>('');
  const [questions, setQuestions] = useState<string[]>(['']);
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

  const addQuestion = () => {
    setQuestions([...questions, '']);
  };

  const updateQuestion = (index: number, value: string) => {
    const newQuestions = [...questions];
    newQuestions[index] = value;
    setQuestions(newQuestions);
  };

  const removeQuestion = (index: number) => {
    setQuestions(questions.filter((_, i) => i !== index));
  };

  const runInterview = async () => {
    if (!selectedPersona) {
      alert('Please select a persona');
      return;
    }

    const validQuestions = questions.filter(q => q.trim());
    if (validQuestions.length === 0) {
      alert('Please add at least one question');
      return;
    }

    setLoading(true);
    try {
      const response = await api.runInterview(selectedPersona, validQuestions);
      setResults(response);
    } catch (error) {
      console.error('Failed to run interview:', error);
      alert('Failed to run interview. Please try again.');
    } finally {
      setLoading(false);
    }
  };

  const resetInterview = () => {
    setResults(null);
    setQuestions(['']);
    setSelectedPersona('');
  };

  return (
    <div className="max-w-4xl mx-auto">
      <div className="mb-8">
        <h1 className="text-3xl font-bold text-gray-900 dark:text-white mb-2">
          Interview Simulation
        </h1>
        <p className="text-gray-600 dark:text-gray-400">
          Conduct a one-on-one interview with an AI persona
        </p>
      </div>

      {!results ? (
        <div className="space-y-6">
          {/* Select Persona */}
          <div className="bg-white dark:bg-slate-800 rounded-xl shadow-md border border-gray-200 dark:border-slate-700 p-6">
            <h2 className="text-xl font-semibold text-gray-900 dark:text-white mb-4">
              Select Persona
            </h2>
            <select
              value={selectedPersona}
              onChange={(e) => setSelectedPersona(e.target.value)}
              className="w-full px-4 py-2 border border-gray-300 dark:border-slate-600 rounded-lg bg-white dark:bg-slate-900 text-gray-900 dark:text-white focus:ring-2 focus:ring-primary-500"
            >
              <option value="">Choose a persona...</option>
              {personas.map((persona) => (
                <option key={persona.name} value={persona.name}>
                  {persona.name} {persona.occupation ? `- ${persona.occupation}` : ''}
                </option>
              ))}
            </select>
          </div>

          {/* Questions */}
          <div className="bg-white dark:bg-slate-800 rounded-xl shadow-md border border-gray-200 dark:border-slate-700 p-6">
            <div className="flex justify-between items-center mb-4">
              <h2 className="text-xl font-semibold text-gray-900 dark:text-white">
                Interview Questions
              </h2>
              <button
                onClick={addQuestion}
                className="flex items-center gap-2 px-4 py-2 bg-primary-600 text-white rounded-lg hover:bg-primary-700 transition-colors text-sm"
              >
                <PlusIcon className="w-4 h-4" />
                Add Question
              </button>
            </div>

            <div className="space-y-3">
              {questions.map((question, index) => (
                <div key={index} className="flex gap-2">
                  <input
                    type="text"
                    value={question}
                    onChange={(e) => updateQuestion(index, e.target.value)}
                    placeholder={`Question ${index + 1}`}
                    className="flex-1 px-4 py-2 border border-gray-300 dark:border-slate-600 rounded-lg bg-white dark:bg-slate-900 text-gray-900 dark:text-white focus:ring-2 focus:ring-primary-500"
                  />
                  {questions.length > 1 && (
                    <button
                      onClick={() => removeQuestion(index)}
                      className="p-2 text-red-600 hover:bg-red-50 dark:hover:bg-red-900/20 rounded-lg transition-colors"
                    >
                      <TrashIcon className="w-5 h-5" />
                    </button>
                  )}
                </div>
              ))}
            </div>
          </div>

          {/* Run Button */}
          <div className="flex justify-center">
            <button
              onClick={runInterview}
              disabled={loading}
              className="flex items-center gap-2 px-8 py-3 bg-green-600 text-white rounded-lg hover:bg-green-700 transition-colors font-medium disabled:opacity-50 disabled:cursor-not-allowed"
            >
              <PlayIcon className="w-5 h-5" />
              {loading ? 'Running Interview...' : 'Run Interview'}
            </button>
          </div>
        </div>
      ) : (
        <div className="space-y-6">
          {/* Results */}
          <div className="bg-white dark:bg-slate-800 rounded-xl shadow-md border border-gray-200 dark:border-slate-700 p-6">
            <div className="flex justify-between items-center mb-6">
              <h2 className="text-xl font-semibold text-gray-900 dark:text-white">
                Interview Results
              </h2>
              <button
                onClick={resetInterview}
                className="px-4 py-2 bg-primary-600 text-white rounded-lg hover:bg-primary-700 transition-colors"
              >
                New Interview
              </button>
            </div>

            <div className="space-y-6">
              {results.results?.map((item: any, index: number) => (
                <div key={index} className="border-b border-gray-200 dark:border-slate-700 last:border-0 pb-6 last:pb-0">
                  <div className="mb-2">
                    <span className="text-sm font-medium text-gray-500 dark:text-gray-400">
                      Question {index + 1}
                    </span>
                    <p className="text-lg font-medium text-gray-900 dark:text-white mt-1">
                      {item.question}
                    </p>
                  </div>
                  <div className="mt-3 p-4 bg-blue-50 dark:bg-blue-900/20 rounded-lg">
                    <span className="text-sm font-medium text-blue-700 dark:text-blue-400">
                      Response:
                    </span>
                    <p className="text-gray-900 dark:text-white mt-1">
                      {item.response}
                    </p>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
