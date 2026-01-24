import { useState, useEffect } from 'react';
import { motion } from 'framer-motion';
import { useApi, useMutation } from '@hooks/useApi';

const ApiDemo = () => {
  const { data: examples, loading, error, refetch } = useApi<any[]>('/examples', []);
  const { mutate: createExample, loading: creating } = useMutation<any, any>('/examples');
  const [newExample, setNewExample] = useState({ name: '', description: '' });

  const handleInputChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const { name, value } = e.target;
    setNewExample((prev) => ({ ...prev, [name]: value }));
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    try {
      await createExample('post', newExample);
      setNewExample({ name: '', description: '' });
      refetch();
    } catch (err) {
      console.error('Error creating example:', err);
    }
  };

  return (
    <section className="py-20 bg-gray-50">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <motion.div
          initial={{ opacity: 0, y: -20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5 }}
          className="text-center mb-12"
        >
          <h2 className="text-3xl md:text-4xl font-bold text-gray-900 mb-4">
            <span className="text-primary-600">API Integration</span> Demo
          </h2>
          <p className="text-xl text-gray-600 max-w-3xl mx-auto">
            This demonstrates the seamless integration between our React frontend and Express backend
          </p>
        </motion.div>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12">
          {/* API Data Display */}
          <div className="bg-white p-8 rounded-xl shadow-sm">
            <h3 className="text-2xl font-bold text-gray-900 mb-6">Examples from API</h3>

            {loading ? (
              <div className="text-center py-8">
                <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-primary-600 mx-auto mb-4"></div>
                <p className="text-gray-600">Loading examples...</p>
              </div>
            ) : error ? (
              <div className="bg-red-50 border border-red-200 p-4 rounded-lg">
                <p className="text-red-600">Error: {error}</p>
                <button
                  onClick={refetch}
                  className="mt-2 text-primary-600 hover:text-primary-700 text-sm"
                >
                  Retry
                </button>
              </div>
            ) : (
              <div className="space-y-4">
                {examples.length > 0 ? (
                  examples.map((example) => (
                    <motion.div
                      key={example.id}
                      initial={{ opacity: 0, y: 10 }}
                      animate={{ opacity: 1, y: 0 }}
                      className="p-4 bg-primary-50 rounded-lg border border-primary-100"
                    >
                      <h4 className="font-semibold text-gray-900 mb-1">{example.name}</h4>
                      <p className="text-gray-600 text-sm mb-2">{example.description}</p>
                      <p className="text-xs text-gray-500">
                        Created: {new Date(example.createdAt).toLocaleString()}
                      </p>
                    </motion.div>
                  ))
                ) : (
                  <p className="text-gray-500 text-center py-8">No examples found</p>
                )}
              </div>
            )}

            <button
              onClick={refetch}
              disabled={loading}
              className={`mt-6 w-full bg-gray-100 hover:bg-gray-200 text-gray-700 py-2 px-4 rounded-lg transition-colors ${loading ? 'opacity-50 cursor-not-allowed' : ''}`}
            >
              {loading ? 'Refreshing...' : 'Refresh Data'}
            </button>
          </div>

          {/* API Form */}
          <div className="bg-white p-8 rounded-xl shadow-sm">
            <h3 className="text-2xl font-bold text-gray-900 mb-6">Create New Example</h3>

            <form onSubmit={handleSubmit} className="space-y-4">
              <div>
                <label htmlFor="name" className="block text-sm font-medium text-gray-700 mb-1">
                  Name*
                </label>
                <input
                  type="text"
                  id="name"
                  name="name"
                  value={newExample.name}
                  onChange={handleInputChange}
                  required
                  className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-primary-500 focus:border-transparent transition-all"
                />
              </div>

              <div>
                <label htmlFor="description" className="block text-sm font-medium text-gray-700 mb-1">
                  Description
                </label>
                <input
                  type="text"
                  id="description"
                  name="description"
                  value={newExample.description}
                  onChange={handleInputChange}
                  className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-primary-500 focus:border-transparent transition-all"
                />
              </div>

              <button
                type="submit"
                disabled={creating || !newExample.name}
                className={`w-full bg-primary-600 hover:bg-primary-700 text-white py-3 px-6 rounded-lg font-medium transition-all duration-200 flex items-center justify-center ${creating || !newExample.name ? 'opacity-70 cursor-not-allowed' : ''}`}
              >
                {creating ? (
                  <>
                    <svg className="animate-spin -ml-1 mr-3 h-5 w-5 text-white" xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24">
                      <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4"></circle>
                      <path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z"></path>
                    </svg>
                    Creating...
                  </>
                ) : (
                  'Create Example'
                )}
              </button>
            </form>

            <div className="mt-6 p-4 bg-gray-50 rounded-lg">
              <h4 className="font-semibold text-gray-900 mb-2">API Endpoint</h4>
              <code className="bg-gray-100 px-2 py-1 rounded text-sm">
                {import.meta.env.VITE_API_BASE_URL || '/api/v1'}/examples
              </code>
              <p className="text-xs text-gray-500 mt-2">
                This form demonstrates POST requests to our Express backend with proper validation and error handling.
              </p>
            </div>
          </div>
        </div>

        {/* API Documentation Link */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.5, duration: 0.5 }}
          className="mt-12 text-center"
        >
          <a
            href="/docs"
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-2 bg-primary-600 hover:bg-primary-700 text-white px-6 py-3 rounded-lg font-medium transition-colors"
          >
            <span>📖</span>
            View Full API Documentation
          </a>
        </motion.div>
      </div>
    </section>
  );
};

export default ApiDemo;