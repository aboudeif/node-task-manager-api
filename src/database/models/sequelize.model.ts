import { Sequelize as SequelizeTy } from "sequelize-typescript";
import { config } from "../../config";
import { User } from "./user.model";
import { Task } from "./task.model";
// eslint-disable-next-line @typescript-eslint/ban-ts-comment
// @ts-ignore
import dbConfig from '../config/config.js';
class Sequelize {
  private _sequelize = new SequelizeTy({
    username: dbConfig.username,
    password: dbConfig.password,
    database: dbConfig.database,
    host: dbConfig.host,
    port: dbConfig.port,
    dialect: dbConfig.dialect,
    pool: dbConfig.pool,
  });

  constructor() {
    if (config.production) {
      this._sequelize.options.logging = false;
    }
    
    this._sequelize.addModels([User, Task]);
  }
}