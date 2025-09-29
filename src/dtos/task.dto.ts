
export class createTaskDTO {
  title!: string;
  description?: string;
  dueDate?: Date;
  status?: number;
  level?: number;
  priority?: number;
  userId!: number; // Assuming tasks are associated with users
}

export class UpdateTaskDTO {
  title?: string;
  description?: string;
  dueDate?: Date;
  status?: number;
  level?: number;
  priority?: number;
  userId?: number; // Optional, in case you want to reassign the task
}