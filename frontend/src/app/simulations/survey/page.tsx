'use client';

import { useState, useEffect } from 'react';
import { PlusIcon, PlayIcon, TrashIcon } from '@heroicons/react/24/outline';
import api from '@/lib/api';
import type { TinyPerson } from '@/types';

export default function SurveyPage() {
  const [personas, setPersonas] = useState<TinyPerson[]>([]);
  const [selectedPersonas, setSelectedPersonas] = useState<string[]>([]);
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

  const togglePersona = (name: string) => {
    setSelectedPersonas(prev =>
      prev.includes(name)
        ? prev.filter(p => p !== name)
        : [...prev, name]
    );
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

  const runSurvey = async () => {
    if (selectedPersonas.length === 0) {
      alert('Please select at least one persona');
      return;
    }

    const validQuestions = questions.filter(q => q.trim());
    if (validQuestions.length === 0) {
      alert('Please add at least one question');
      return;
    }

    setLoading(true);
    try {
      const questionObjects = validQuestions.map(q => ({ question: q }));
      const response = await api.runSurvey(selectedPersonas, questionObjects);
      setResults(response);
    } catch (error) {
      console.error('Failed to run survey:', error);
      alert('Failed to run survey. Please try again.');
    } finally {
      setLoading(false);
    }
  };

  const resetSurvey = () => {
    setResults(null);
    setQuestions(['']);
    setSelectedPersonas([]);
  };

  return (
    <div className="max-w-6xl mx-auto">
      <div className="mb-8">
        <h1 className="text-3xl font-bold text-gray-900 dark:text-white mb-2">
          Survey Simulation
        </h1>
        <p className="text-gray-600 dark:text-gray-400">
          Collect responses from multiple personas
        </p>
      </div>

      {!results ? (
        <div className="space-y-6">
          {/* Select Personas */}
          <div className="bg-white dark:bg-slate-800 rounded-xl shadow-md border border-gray-200 dark:border-slate-700 p-6">
            <h2 className="text-xl font-semibold text-gray-900 dark:text-white mb-4">
              Select Personas ({selectedPersonas.length} selected)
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

          {/* Questions */}
          <div className="bg-white dark:bg-slate-800 rounded-xl shadow-md border border-gray-200 dark:border-slate-700 p-6">
            <div className="flex justify-between items-center mb-4">
              <h2 className="text-xl font-semibold text-gray-900 dark:text-white">
                Survey Questions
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
              onClick={runSurvey}
              disabled={loading}
              className="flex items-center gap-2 px-8 py-3 bg-purple-600 text-white rounded-lg hover:bg-purple-700 transition-colors font-medium disabled:opacity-50 disabled:cursor-not-allowed"
            >
              <PlayIcon className="w-5 h-5" />
              {loading ? 'Running Survey...' : 'Run Survey'}
            </button>
          </div>
        </div>
      ) : (
        <div className="space-y-6">
          {/* Results */}
          <div className="bg-white dark:bg-slate-800 rounded-xl shadow-md border border-gray-200 dark:border-slate-700 p-6">
            <div className="flex justify-between items-center mb-6">
              <h2 className="text-xl font-semibold text-gray-900 dark:text-white">
                Survey Results
              </h2>
              <button
                onClick={resetSurvey}
                className="px-4 py-2 bg-primary-600 text-white rounded-lg hover:bg-primary-700 transition-colors"
              >
                New Survey
              </button>
            </div>

            <div className="space-y-8">
              {results.results?.map((agentResult: any, index: number) => (
                <div key={index} className="border-b border-gray-200 dark:border-slate-700 last:border-0 pb-8 last:pb-0">
                  <h3 className="text-lg font-semibold text-gray-900 dark:text-white mb-4">
                    {agentResult.agent}
                  </h3>
                  <div className="space-y-4">
                    {agentResult.responses?.map((item: any, qIndex: number) => (
                      <div key={qIndex} className="ml-4">
                        <p className="font-medium text-gray-700 dark:text-gray-300 mb-2">
                          Q{qIndex + 1}: {item.question}
                        </p>
                        <div className="p-3 bg-purple-50 dark:bg-purple-900/20 rounded-lg">
                          <p className="text-gray-900 dark:text-white">
                            {item.response}
                          </p>
                        </div>
                      </div>
                    ))}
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
