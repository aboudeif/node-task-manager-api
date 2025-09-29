import { inject, injectable } from "inversify";
import { TaskRepository, UserRepository } from "../repositories";
import { TYPES } from "../types";
import { FunctionalException } from "../exceptions";
import { ErrorCode } from "../common";
import { Optional } from "sequelize";
import { Task } from "../database/models";
import { NullishPropertiesOf } from "sequelize/types/utils";

@injectable()
export class TaskService {
  constructor(
    @inject(TYPES.TaskRepository) private taskRepository: TaskRepository,
    @inject(TYPES.UserRepository) private userRepository: UserRepository
  ) {}
  
  async getTaskById(taskId: number) {
    const task = await this.taskRepository.findById(taskId);
    if (!task) throw new FunctionalException(ErrorCode.TASK_NOT_FOUND);
    return task;
  }

  async getAllTasksForUser(userId: number) {
    const user = await this.userRepository.findById(userId);
    if (!user) throw new FunctionalException(ErrorCode.USER_NOT_FOUND);
    return this.taskRepository.findAllByUserId(userId);
  }

  async createTask(data: Optional<Task, NullishPropertiesOf<Task>>) {
    const user = await this.userRepository.findById(data.userId);
    if (!user) throw new FunctionalException(ErrorCode.USER_NOT_FOUND);
    return this.taskRepository.create(data);
  }

  async updateTask(taskId: number, updates: Partial<Task>) {
    const task = await this.taskRepository.findById(taskId);
    if (!task) throw new FunctionalException(ErrorCode.TASK_NOT_FOUND);
    return this.taskRepository.update(updates as any, task);
  }

  async deleteTask(taskId: number) {
    const task = await this.taskRepository.findById(taskId);
    if (!task) throw new FunctionalException(ErrorCode.TASK_NOT_FOUND);
    return this.taskRepository.delete(task);
  }
}
