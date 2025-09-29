import { injectable } from "inversify";
import { Task } from "../database/models";
import { UpdateTaskDTO } from "../dtos";
import { NullishPropertiesOf } from "sequelize/types/utils";
import { Optional } from "sequelize";

@injectable()
export class TaskRepository {

  async findById(id: number) {
    return Task.findByPk(id, { include: ['user'] });
  }

  async findAllByUserId(userId: number) {
    return Task.findAll({ where: { userId } });
  }

  
  async create(data: Optional<Task, NullishPropertiesOf<Task>>) {
    return Task.create(data);
  }

  async update(data: UpdateTaskDTO, task: Task) {
    task.title = data.title ?? task.title;
    task.description = data.description ?? task.description;
    task.dueDate = data.dueDate ?? task.dueDate;
    task.status = data.status ?? task.status;
    task.level = data.level ?? task.level;
    task.priority = data.priority ?? task.priority;
    task.userId = data.userId ?? task.userId;

    return Task.update(data, { where: { id: task.id } });
  }

  async delete(task: Task) {
    return task.destroy();
  }
  
}