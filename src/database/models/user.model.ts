import { AutoIncrement, Column, CreatedAt, HasMany, Model, PrimaryKey, Table, Unique, UpdatedAt } from "sequelize-typescript";
import { Task } from ".";
import { DataTypes } from "sequelize";

@Table
export class User extends Model<User> {
  @PrimaryKey
  @AutoIncrement
  @Column(DataTypes.INTEGER.UNSIGNED)
  declare id: number;

  @Column(DataTypes.STRING)
  declare username: string;

  @Unique
  @Column(DataTypes.STRING)
  declare email: string;

  @Column(DataTypes.STRING)
  declare password: string;

  @CreatedAt
  @Column(DataTypes.DATE)
  declare readonly createdAt: Date;

  @UpdatedAt
  @Column(DataTypes.DATE)
  declare readonly updatedAt: Date;
  
  @HasMany(() => Task)
  declare tasks: Task[];
}