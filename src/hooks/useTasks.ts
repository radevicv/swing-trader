import { useState, useEffect } from 'react';
import { Task } from '@/types/types';

export const useTasks = () => {
  const [tasks, setTasks] = useState<Task[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  const fetchTasks = async () => {
    try {
      setLoading(true);
      setError(null);
      
      const response = await fetch('/api/tasks');
      
      if (!response.ok) {
        if (response.status === 401) {
          throw new Error('Unauthorized - please login again');
        }
        throw new Error('Failed to fetch tasks');
      }
      
      const data = await response.json();
      setTasks(data);
    } catch (err) {
      setError(err instanceof Error ? err.message : 'An error occurred');
      console.error('Error fetching tasks:', err);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchTasks();
  }, []);

  const refreshTasks = () => {
    fetchTasks();
  };

  const createTask = async (taskData: any) => {
    try {
      setLoading(true);
      setError(null);
      
      console.log('Creating task with data:', taskData);
      
      // Use Next.js API route instead of calling external API directly
      const response = await fetch('/api/tasks/create', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify(taskData),
      });
      
      console.log('API response status:', response.status);
      
      if (!response.ok) {
        if (response.status === 401) {
          throw new Error('Unauthorized - please login again');
        }
        const errorData = await response.json();
        console.error('API error response:', errorData);
        throw new Error(`Failed to create task: ${errorData.error || 'Unknown error'}`);
      }
      
      const data = await response.json();
      console.log('API success response:', data);
      
      // Refresh tasks after successful creation
      await fetchTasks();
      
      return data;
    } catch (err) {
      setError(err instanceof Error ? err.message : 'An error occurred');
      console.error('Error creating task:', err);
      throw err;
    } finally {
      setLoading(false);
    }
  };

  return {
    tasks,
    loading,
    error,
    refreshTasks,
    createTask,
  };
};
