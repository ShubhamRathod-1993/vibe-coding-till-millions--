import { useState, useEffect } from 'react';
import api from '../utils/api';

export const useApi = <T>(endpoint: string, initialData: T = [] as any) => {
  const [data, setData] = useState<T>(initialData);
  const [loading, setLoading] = useState<boolean>(true);
  const [error, setError] = useState<string | null>(null);

  const fetchData = async () => {
    try {
      setLoading(true);
      setError(null);
      const response = await api.get(endpoint);
      setData(response.data);
    } catch (err) {
      setError(err.message || 'Failed to fetch data');
      console.error(`Error fetching data from ${endpoint}:`, err);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchData();
  }, [endpoint]);

  const refetch = () => {
    fetchData();
  };

  return { data, loading, error, refetch };
};

export const useMutation = <T, U>(endpoint: string) => {
  const [loading, setLoading] = useState<boolean>(false);
  const [error, setError] = useState<string | null>(null);
  const [data, setData] = useState<T | null>(null);

  const mutate = async (method: 'post' | 'put' | 'delete' = 'post', payload?: U) => {
    try {
      setLoading(true);
      setError(null);
      let response;
      
      switch (method) {
        case 'post':
          response = await api.post(endpoint, payload);
          break;
        case 'put':
          response = await api.put(endpoint, payload);
          break;
        case 'delete':
          response = await api.delete(endpoint);
          break;
        default:
          throw new Error('Invalid HTTP method');
      }
      
      setData(response.data);
      return response.data;
    } catch (err) {
      setError(err.message || 'Mutation failed');
      console.error(`Error with ${method} to ${endpoint}:`, err);
      throw err;
    } finally {
      setLoading(false);
    }
  };

  return { mutate, loading, error, data };
};