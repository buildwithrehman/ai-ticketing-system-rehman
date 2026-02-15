import { type ClassValue, clsx } from "clsx"
import { twMerge } from "tailwind-merge"

export function cn(...inputs: ClassValue[]) {
  return twMerge(clsx(inputs))
}

export function formatDate(date: Date | string): string {
  const d = typeof date === 'string' ? new Date(date) : date;
  return new Intl.DateTimeFormat('en-US', {
    month: 'short',
    day: 'numeric',
    year: 'numeric',
    hour: 'numeric',
    minute: '2-digit',
    hour12: true
  }).format(d);
}

export function generateTicketId(): string {
  const timestamp = Date.now().toString().slice(-5);
  const random = Math.floor(Math.random() * 1000).toString().padStart(3, '0');
  return `TKT-${timestamp}${random}`;
}

export function calculateSLADeadline(
  priority: 'Low' | 'Medium' | 'High',
  createdAt: Date
): Date {
  const deadline = new Date(createdAt);
  const hoursToAdd = priority === 'High' ? 4 : priority === 'Medium' ? 24 : 72;
  deadline.setHours(deadline.getHours() + hoursToAdd);
  return deadline;
}

export function getStatusColor(priority: 'Low' | 'Medium' | 'High'): string {
  const colors = {
    High: 'bg-red-100 text-red-800 border-red-200',
    Medium: 'bg-yellow-100 text-yellow-800 border-yellow-200',
    Low: 'bg-green-100 text-green-800 border-green-200'
  };
  return colors[priority];
}

export function getPriorityColor(priority: 'Low' | 'Medium' | 'High' | string): string {
  const colors: Record<string, string> = {
    High: 'bg-red-100 text-red-600',
    Medium: 'bg-yellow-100 text-yellow-600',
    Low: 'bg-green-100 text-green-600',
    Critical: 'bg-red-200 text-red-800'
  };
  return colors[priority] || 'bg-gray-100 text-gray-600';
}

export function validateTicket(
  title: string,
  description: string
): { valid: boolean; errors: string[] } {
  const errors: string[] = [];
  
  if (!title || title.trim().length < 5) {
    errors.push('Title must be at least 5 characters long');
  }
  
  if (!description || description.trim().length < 20) {
    errors.push('Description must be at least 20 characters long');
  }
  
  return {
    valid: errors.length === 0,
    errors
  };
}
