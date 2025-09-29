import { injectable, inject } from "inversify";
import { TYPES } from "../types/types";
import { UserRepository } from "../repositories";
import bcrypt from "bcrypt";
import jwt from "jsonwebtoken";
import { ErrorCode } from "../common";
import { FunctionalException } from "../exceptions";
import { JWT_CONFIG } from "../config";
import { User } from "../database/models";
import { NullishPropertiesOf } from "sequelize/types/utils";
import { Optional } from "sequelize";

@injectable()
export class AuthService {
  constructor(
    @inject(TYPES.UserRepository) private userRepository: UserRepository
  ) {}

  async register(email: string, password: string) {
    const existingUser = await this.userRepository.findByEmail(email);
    if (existingUser) throw new FunctionalException(ErrorCode.USER_ALREADY_EXISTS);

    const hashed = await bcrypt.hash(password, 10);
    return this.userRepository.create({ email, password: hashed } as Optional<User, NullishPropertiesOf<User>> );
  }

  async login(email: string, password: string) {
    const user = await this.userRepository.findByEmail(email);
    if (!user) throw new FunctionalException(ErrorCode.INVALID_CREDENTIALS);

    const valid = await bcrypt.compare(password, user.password);
    if (!valid) throw new FunctionalException(ErrorCode.INVALID_CREDENTIALS);

    if (!JWT_CONFIG.secret) {
      throw new FunctionalException(ErrorCode.JWT_SECRET_NOT_DEFINED);
    }

    const token = jwt.sign({ id: user.id }, JWT_CONFIG.secret as jwt.Secret, {
      expiresIn: JWT_CONFIG.expiresIn as string,
    });

    return { user, token };
  }
}
