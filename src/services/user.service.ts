import { injectable, inject } from "inversify";
import { TYPES } from "../types/types";
import { UserRepository } from "../repositories";
import bcrypt from "bcrypt";
import { FunctionalException } from "../exceptions";
import { ErrorCode } from "../common";

@injectable()
export class UserService {
  constructor(
    @inject(TYPES.UserRepository) private userRepository: UserRepository
  ) {}

  async getProfile(userId: number) {
    return this.userRepository.findById(userId);
  }

  async updateProfile(userId: number, updates: { email?: string }) {
    return this.userRepository.update(userId, updates);
  }

  async updatePassword(userId: number, oldPassword: string, newPassword: string) {
    const user = await this.userRepository.findById(userId);
    if (!user) throw new FunctionalException(ErrorCode.USER_NOT_FOUND);

    const valid = await bcrypt.compare(oldPassword, user.password);
    if (!valid) throw new FunctionalException(ErrorCode.INVALID_OLD_PASSWORD);

    const hashed = await bcrypt.hash(newPassword, 10);
    return this.userRepository.update(userId, { password: hashed });
  }
}
