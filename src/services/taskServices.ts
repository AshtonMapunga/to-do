import { Task, CreateTaskData, UpdateTaskData } from '../types/task';
import { API_BASE_URL } from '../utils/constants';

class TaskService {
  private baseUrl = `${API_BASE_URL}/task`;

  async getAllTasks(): Promise<Task[]> {
    const response = await fetch(`${this.baseUrl}/getall`);
    if (!response.ok) {
      throw new Error('Failed to fetch tasks');
    }
    return response.json();
  }

  async getTaskById(id: string): Promise<Task> {
    const response = await fetch(`${this.baseUrl}/get/${id}`);
    if (!response.ok) {
      throw new Error('Failed to fetch task');
    }
    return response.json();
  }

  async createTask(taskData: CreateTaskData): Promise<Task> {
    const response = await fetch(`${this.baseUrl}/create`, {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
      },
      body: JSON.stringify(taskData),
    });
    if (!response.ok) {
      throw new Error('Failed to create task');
    }
    return response.json();
  }

  async updateTask(taskData: UpdateTaskData): Promise<Task> {
    const response = await fetch(`${this.baseUrl}/update/${taskData.id}`, {
      method: 'PUT',
      headers: {
        'Content-Type': 'application/json',
      },
      body: JSON.stringify(taskData),
    });
    if (!response.ok) {
      throw new Error('Failed to update task');
    }
    return response.json();
  }

  async deleteTask(id: string): Promise<void> {
    const response = await fetch(`${this.baseUrl}/delete/${id}`, {
      method: 'DELETE',
    });
    if (!response.ok) {
      throw new Error('Failed to delete task');
    }
  }
}

export const taskService = new TaskService();