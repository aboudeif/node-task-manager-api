import { AllowNull, AutoIncrement, BelongsTo, Column, CreatedAt, Default, ForeignKey, Model, PrimaryKey, Table, UpdatedAt } from "sequelize-typescript";
import { User } from ".";
import { DataTypes } from "sequelize";
import { TASK_CONFIG } from "../../config";

@Table
export class Task extends Model<Task> {
  @PrimaryKey
  @AutoIncrement
  @Column(DataTypes.INTEGER.UNSIGNED)
  declare id: number;

  @AllowNull(true)
  @Default(TASK_CONFIG.defaultTitle)
  @Column(DataTypes.STRING)
  declare title: string;

  @AllowNull(true)
  @Default(TASK_CONFIG.defaultDescription)
  @Column(DataTypes.STRING)
  declare description: string;

  @AllowNull(true)
  @Default(TASK_CONFIG.defaultDueDate)
  @Column(DataTypes.DATE)
  declare dueDate: Date;

  @AllowNull(true)
  @Default(TASK_CONFIG.defaultLevel)
  @Column(DataTypes.TINYINT)
  declare level: number; // 0: low, 1: medium, 2: high

  @AllowNull(true)
  @Default(TASK_CONFIG.defaultPriority)
  @Column(DataTypes.TINYINT)
  declare priority: number;

  @AllowNull(true)
  @Default(TASK_CONFIG.defaultStatus)
  @Column(DataTypes.TINYINT)
  declare status: number; // 0: pending, 1: in-progress, 2: completed

  @ForeignKey(() => User)
  @Column(DataTypes.INTEGER.UNSIGNED)
  declare userId: number;

  @CreatedAt
  @Column(DataTypes.DATE)
  declare readonly createdAt: Date;

  @UpdatedAt
  @Column(DataTypes.DATE)
  declare readonly updatedAt: Date;

  @BelongsTo(() => User)
  declare user: User;
}