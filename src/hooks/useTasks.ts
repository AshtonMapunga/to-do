import { useQuery } from '@tanstack/react-query';
import { Task, TaskFilters, SortField, SortOrder } from '../types/task';
import { useMemo } from 'react';
import { taskService } from '@/services/taskServices';

export const useTasks = (filters: TaskFilters, sortField: SortField, sortOrder: SortOrder) => {
  const { data: tasks = [], isLoading, error } = useQuery({
    queryKey: ['tasks'],
    queryFn: taskService.getAllTasks,
  });

  const filteredAndSortedTasks = useMemo(() => {
    let filtered = tasks.filter(task => {
      const matchesStatus = filters.status === 'All' || task.status === filters.status;
      const matchesAssignee = !filters.assignee || 
        task.assignee.toLowerCase().includes(filters.assignee.toLowerCase());
      const matchesSearch = !filters.search ||
        task.title.toLowerCase().includes(filters.search.toLowerCase()) ||
        task.description.toLowerCase().includes(filters.search.toLowerCase());

      return matchesStatus && matchesAssignee && matchesSearch;
    });

    // Sort tasks
    filtered.sort((a, b) => {
      let aValue: any = a[sortField];
      let bValue: any = b[sortField];

      if (sortField === 'dueDate') {
        aValue = new Date(aValue).getTime();
        bValue = new Date(bValue).getTime();
      } else if (sortField === 'priority') {
        const priorityOrder = { High: 3, Medium: 2, Low: 1 };
        aValue = priorityOrder[aValue as keyof typeof priorityOrder];
        bValue = priorityOrder[bValue as keyof typeof priorityOrder];
      }

      if (sortOrder === 'asc') {
        return aValue > bValue ? 1 : -1;
      } else {
        return aValue < bValue ? 1 : -1;
      }
    });

    return filtered;
  }, [tasks, filters, sortField, sortOrder]);

  return {
    tasks: filteredAndSortedTasks,
    isLoading,
    error: error as Error | null,
  };
};