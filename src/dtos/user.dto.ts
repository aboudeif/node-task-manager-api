// Request DTOs
export class RegisterUserDTO {
  username!: string;
  email!: string;
  password!: string;
}

export class LoginUserDTO {
  email!: string;
  password!: string;
}

// Response DTOs
export class UserProfileDTO {
  id!: number;
  username!: string;
  email!: string;
  createdAt!: Date;
}

export interface createUserDTO {
  username: string;
  email: string;
  password: string;
}