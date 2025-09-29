import { injectable } from "inversify";
import { User } from "../database/models";
import { NullishPropertiesOf } from "sequelize/types/utils";
import { Optional } from "sequelize";

@injectable()
export class UserRepository {
  async findById(id: number) {
    return User.findByPk(id);
  }

  async findByEmail(email: string) {
    return User.findOne({ where: { email } });
  }

  async create(data: Optional<User, NullishPropertiesOf<User>>) {
    return User.create(data);
  }

  async update(id: number, updates: Partial<{ email: string; password: string }>) {
    await User.update(updates, { where: { id } });
    return this.findById(id);
  }
}
